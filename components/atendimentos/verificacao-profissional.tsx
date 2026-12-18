'use client'

import {
  BadgeCheck,
  Brain,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { MockQrCode } from '@/components/ui/mock-qrcode'
import {
  CHAVE_CREDENCIAL,
  lerCredencial,
  limparCredencial,
} from '@/lib/credencial'
import type { CredencialPayload, Papel } from '@/lib/credencial'
import {
  getCredencial,
  getProfissionalAtual,
  resetarVerificacao,
  setCredencial,
  setPapelAtivo,
  setProfissionalVerificado,
} from '@/lib/profissional-store'

function criarSessaoCredencial() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

type Fase =
  | 'escolha'
  | 'qr'
  | 'aguardando'
  | 'qr-paciente'
  | 'aguardando-paciente'
  | 'verificado'
  | 'negado'

interface VerificacaoProfissionalProps {
  aberto: boolean
  nomePaciente: string
  onConfirmar: () => void
  onFechar: () => void
}

const PAPEIS: { papel: Papel; rotulo: string; descricao: string; icone: typeof Stethoscope }[] = [
  {
    papel: 'medico',
    rotulo: 'Médico',
    descricao: 'Dr. Carlos Almeida · Clínico Geral',
    icone: Stethoscope,
  },
  {
    papel: 'psicologo',
    rotulo: 'Psicólogo',
    descricao: 'Dra. Ana Souza · Psicóloga Clínica',
    icone: Brain,
  },
]

export function VerificacaoProfissional({
  aberto,
  nomePaciente,
  onConfirmar,
  onFechar,
}: VerificacaoProfissionalProps) {
  const [fase, setFase] = useState<Fase>('escolha')
  const [sessaoCredencial, setSessaoCredencial] = useState(criarSessaoCredencial)
  const [sessaoPaciente, setSessaoPaciente] = useState(criarSessaoCredencial)
  const credencialProcessadaRef = useRef(false)
  const compartilhamentoProcessadoRef = useRef(false)

  const processarCredencial = useCallback((payload: CredencialPayload) => {
    if (credencialProcessadaRef.current) return
    credencialProcessadaRef.current = true
    limparCredencial()
    if (payload.autorizado) {
      setCredencial(payload)
      compartilhamentoProcessadoRef.current = false
      setSessaoPaciente(criarSessaoCredencial())
      setFase('qr-paciente')
    } else {
      setFase('negado')
    }
  }, [])

  const processarCompartilhamentoPaciente = useCallback((payload: CredencialPayload) => {
    if (compartilhamentoProcessadoRef.current) return
    compartilhamentoProcessadoRef.current = true
    limparCredencial()
    if (payload.autorizado) {
      setProfissionalVerificado()
      setFase('verificado')
    } else {
      setFase('negado')
    }
  }, [])

  const abrirQr = useCallback((proximo: Fase = 'qr') => {
    credencialProcessadaRef.current = false
    compartilhamentoProcessadoRef.current = false
    setSessaoCredencial(criarSessaoCredencial())
    setSessaoPaciente(criarSessaoCredencial())
    setFase(proximo)
  }, [])

  useEffect(() => {
    if (!aberto) return
    resetarVerificacao()
    abrirQr('escolha')
    const pendente = lerCredencial()
    if (pendente) processarCredencial(pendente)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, abrirQr, onFechar, processarCredencial])

  useEffect(() => {
    if (!aberto) return
    const aoReceber = (e: StorageEvent) => {
      if (e.key !== CHAVE_CREDENCIAL || e.newValue == null) return
      let payload: CredencialPayload | null = null
      try {
        payload = JSON.parse(e.newValue) as CredencialPayload
      } catch {
        return
      }
      if (fase === 'qr-paciente' || fase === 'aguardando-paciente') {
        processarCompartilhamentoPaciente(payload)
        return
      }
      processarCredencial(payload)
    }
    window.addEventListener('storage', aoReceber)
    return () => window.removeEventListener('storage', aoReceber)
  }, [aberto, fase, processarCompartilhamentoPaciente, processarCredencial])

  useEffect(() => {
    if (!aberto || fase !== 'verificado') return
    const timer = window.setTimeout(() => onConfirmar(), 1600)
    return () => window.clearTimeout(timer)
  }, [aberto, fase, onConfirmar])

  useEffect(() => {
    if (
      !aberto ||
      (fase !== 'qr' &&
        fase !== 'aguardando' &&
        fase !== 'qr-paciente' &&
        fase !== 'aguardando-paciente')
    ) {
      return
    }

    const sessaoAtual =
      fase === 'qr-paciente' || fase === 'aguardando-paciente'
        ? sessaoPaciente
        : sessaoCredencial

    let ativo = true
    let finalizado = false
    const buscarCredencial = async () => {
      if (finalizado) return
      try {
        const response = await fetch(
          `/api/credenciais/sessoes/${encodeURIComponent(sessaoAtual)}`,
          { cache: 'no-store' },
        )
        if (!ativo || !response.ok) return

        const data = (await response.json()) as { credencial: CredencialPayload | null }
        if (!data.credencial) return

        finalizado = true
        if (fase === 'qr-paciente' || fase === 'aguardando-paciente') {
          processarCompartilhamentoPaciente(data.credencial)
          return
        }
        processarCredencial(data.credencial)
      } catch {
        return
      }
    }

    void buscarCredencial()
    const interval = window.setInterval(buscarCredencial, 1000)

    return () => {
      ativo = false
      window.clearInterval(interval)
    }
  }, [
    aberto,
    fase,
    processarCompartilhamentoPaciente,
    processarCredencial,
    sessaoCredencial,
    sessaoPaciente,
  ])

  if (!aberto) return null

  const abrirAppPaciente = () => {
    window.open(
      `${urlPopup}`,
      'RedeSaudeID',
      'width=400,height=800,left=200,top=80',
    )
    setFase('aguardando')
  }

  const abrirCompartilhamentoPaciente = () => {
    window.open(
      `${urlCompartilhamentoPaciente}`,
      'SaudeIDPaciente',
      'width=400,height=800,left=640,top=80',
    )
    setFase('aguardando-paciente')
  }

  const credencial = getCredencial()?.profissional ?? getProfissionalAtual()

  const p = getProfissionalAtual()
  const urlPopup = `${window.location.origin}/mobile?${new URLSearchParams({
    direto: '1',
    modo: 'credencial-profissional',
    papel: p.papel,
    profissional: p.nome,
    especialidade: p.especialidade,
    documento: p.documento,
    paciente: nomePaciente,
    sessao: sessaoCredencial,
  }).toString()}`

  const urlCompartilhamentoPaciente = `${window.location.origin}/mobile?${new URLSearchParams({
    modo: 'compartilhar-dados',
    papel: p.papel,
    profissional: p.nome,
    especialidade: p.especialidade,
    documento: p.documento,
    paciente: nomePaciente,
    sessao: sessaoPaciente,
  }).toString()}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1200] flex items-end justify-center p-3 sm:items-center sm:p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />

      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 text-center shadow-xl sm:p-8">
        {fase === 'escolha' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EDF4FF]">
              <ShieldCheck className="size-6 text-[#01496A]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Qual profissional vai realizar o atendimento?
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Selecione o perfil de credencial que será verificado no app{' '}
              <strong>Rede Saúde ID</strong>.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {PAPEIS.map(({ papel, rotulo, descricao, icone: Icone }) => (
                <button
                  key={papel}
                  type="button"
                  onClick={() => {
                    setPapelAtivo(papel)
                    abrirQr()
                  }}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-[#31587F] hover:bg-[#EDF4FF]"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#31587F]/10">
                    <Icone className="size-5 text-[#31587F]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-neutral-900">{rotulo}</p>
                    <p className="text-sm text-neutral-600">{descricao}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {fase === 'qr' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EDF4FF]">
              <ShieldCheck className="size-6 text-[#01496A]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Verificação de identidade profissional
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Clique no QR Code para abrir o app <strong>Rede Saúde ID</strong> no celular ou aponte a
              câmera para ele. Assim que a credencial profissional for aprovada, será solicitado o
              compartilhamento dos dados do paciente.
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={abrirAppPaciente}
                aria-label="Abrir app Rede Saúde ID para ler o QR Code"
                className="group relative rounded-2xl border border-neutral-200 p-3 transition-colors hover:border-[#31587F]"
              >
                <MockQrCode conteudo={urlPopup} />
                <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/0 transition-colors group-hover:bg-white/20" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-green/10 px-4 py-3 text-left text-sm text-brand-green">
              <Smartphone className="mt-0.5 size-4 shrink-0" />
              <span>
                Uma janela do celular será aberta para aceitar a credencial do profissional.
              </span>
            </div>
          </>
        )}

        {fase === 'aguardando' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-green/10">
              <Loader2 className="size-6 animate-spin text-brand-green" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Aguardando credencial profissional...
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              A credencial do profissional está sendo validada no app <strong>Rede Saúde ID</strong>.
              Depois da aprovação, será exibido o QR Code do paciente.
            </p>

            <div className="mt-6 flex justify-end">
              <Button variant="secondary" onClick={() => setFase('qr')}>
                Cancelar
              </Button>
            </div>
          </>
        )}

        {fase === 'qr-paciente' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#F7F2FE]">
              <QrCode className="size-6 text-[#542CC8]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Autorizar dados do paciente
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Peça ao paciente para escanear este QR Code, fazer login no app e compartilhar os
              dados. O atendimento só será liberado depois dessa autorização.
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={abrirCompartilhamentoPaciente}
                aria-label="Abrir app Rede Saúde ID para autorização do paciente"
                className="group relative rounded-2xl border border-neutral-200 p-3 transition-colors hover:border-[#542CC8]"
              >
                <MockQrCode conteudo={urlCompartilhamentoPaciente} />
                <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/0 transition-colors group-hover:bg-white/20" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F7F2FE] px-4 py-3 text-left text-sm text-[#542CC8]">
              <Smartphone className="mt-0.5 size-4 shrink-0" />
              <span>
                Em localhost, clique no QR para abrir a simulação do mobile. No uso real, o paciente
                escaneia pelo celular.
              </span>
            </div>
          </>
        )}

        {fase === 'aguardando-paciente' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-green/10">
              <Loader2 className="size-6 animate-spin text-brand-green" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Aguardando compartilhamento do paciente...
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {nomePaciente} precisa fazer login no app, abrir credenciais e aceitar o
              compartilhamento dos dados.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="rounded-2xl border border-neutral-200 p-3">
                <MockQrCode conteudo={urlCompartilhamentoPaciente} />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="secondary" onClick={() => setFase('qr-paciente')}>
                Cancelar
              </Button>
            </div>
          </>
        )}

        {fase === 'verificado' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-lime/20">
              <BadgeCheck className="size-6 text-brand-green" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">Acesso autorizado</h2>
            <p className="mt-2 text-sm text-neutral-600">
              A credencial foi compartilhada pelo paciente e a identidade foi verificada.
            </p>

            <div className="mt-5 rounded-xl bg-neutral-100 p-4 text-left">
              <p className="text-sm text-neutral-600">Credencial recebida</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">{credencial.nome}</p>
              <p className="mt-1 text-sm text-neutral-600">{credencial.especialidade}</p>
              <p className="mt-1 text-sm font-medium text-brand-green">{credencial.documento}</p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-neutral-600">
              <Loader2 className="size-4 animate-spin" />
              Redirecionando para o atendimento...
            </div>
          </>
        )}

        {fase === 'negado' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-red-50">
              <XCircle className="size-6 text-red-500" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">Acesso negado</h2>
            <p className="mt-2 text-sm text-neutral-600">
              {nomePaciente} recusou o compartilhamento da credencial. Solicite uma nova leitura
              do QR Code.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={onFechar}>
                Cancelar
              </Button>
              <Button
                className="bg-brand-lime text-brand-lime-foreground hover:brightness-95"
                onClick={() => abrirQr()}
              >
                <QrCode className="size-4" />
                Tentar novamente
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

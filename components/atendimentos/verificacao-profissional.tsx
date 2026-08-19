'use client'

import {
  BadgeCheck,
  Brain,
  Eye,
  EyeOff,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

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

type Fase = 'escolha' | 'qr' | 'aguardando' | 'verificado' | 'negado'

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
  const [emailMedico, setEmailMedico] = useState('')
  const [senhaMedico, setSenhaMedico] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [loginErro, setLoginErro] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)

  const processarCredencial = useCallback((payload: CredencialPayload) => {
    limparCredencial()
    if (payload.autorizado) {
      setCredencial(payload)
      setProfissionalVerificado()
      const emailPadrao =
        payload.profissional.papel === 'medico'
          ? 'carlos.almeida@cpqd.com.br'
          : 'ana.souza@cpqd.com.br'
      setEmailMedico(emailPadrao)
      setSenhaMedico('123456')
      setLoginErro(false)
      setLoginLoading(false)
      setFase('verificado')
    } else {
      setFase('negado')
    }
  }, [])

  useEffect(() => {
    if (!aberto) return
    resetarVerificacao()
    setFase('escolha')
    const pendente = lerCredencial()
    if (pendente) processarCredencial(pendente)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, onFechar, processarCredencial])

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
      processarCredencial(payload)
    }
    window.addEventListener('storage', aoReceber)
    return () => window.removeEventListener('storage', aoReceber)
  }, [aberto, processarCredencial])

  if (!aberto) return null

  const abrirAppPaciente = () => {
    window.open(
      `${urlPopup}`,
      'SaudeID',
      'width=400,height=800,left=200,top=80',
    )
    setFase('aguardando')
  }

  const credencial = getCredencial()?.profissional ?? getProfissionalAtual()

  const entrarEIniciar = () => {
    if (!emailMedico.trim() || !senhaMedico.trim()) {
      setLoginErro(true)
      return
    }
    setLoginErro(false)
    setLoginLoading(true)
    window.setTimeout(() => {
      setLoginLoading(false)
      onConfirmar()
    }, 1200)
  }

  const p = getProfissionalAtual()
  const urlPopup = `${window.location.origin}/mobile?${new URLSearchParams({
    direto: '1',
    papel: p.papel,
    profissional: p.nome,
    especialidade: p.especialidade,
    documento: p.documento,
    paciente: nomePaciente,
  }).toString()}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1200] flex items-center justify-center p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />

      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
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
              <strong>Saúde iD</strong>.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {PAPEIS.map(({ papel, rotulo, descricao, icone: Icone }) => (
                <button
                  key={papel}
                  type="button"
                  onClick={() => {
                    setPapelAtivo(papel)
                    setFase('qr')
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
              Clique no QR Code para abrir o app <strong>Saúde iD</strong> no celular ou aponte a
              câmera para ele. Assim que o paciente autorizar, o acesso é liberado aqui
              automaticamente.
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={abrirAppPaciente}
                aria-label="Abrir app Saúde iD para ler o QR Code"
                className="group relative rounded-2xl border border-neutral-200 p-3 transition-colors hover:border-[#31587F]"
              >
                <MockQrCode conteudo={urlPopup} />
                <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/0 transition-colors group-hover:bg-white/20" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-green/10 px-4 py-3 text-left text-sm text-brand-green">
              <Smartphone className="mt-0.5 size-4 shrink-0" />
              <span>
                Uma janela do celular será aberta para o paciente autorizar o compartilhamento da
                credencial.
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
              Aguardando autorização do paciente...
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {nomePaciente} está lendo o QR Code no app <strong>Saúde iD</strong>. A credencial
              será compartilhada automaticamente quando aprovada.
            </p>

            <div className="mt-6 flex justify-end">
              <Button variant="secondary" onClick={() => setFase('qr')}>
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

            <div className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 text-left">
              <p className="text-sm font-bold text-neutral-900">Login do profissional</p>

              <div className="mt-3 flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email-medico" className="text-sm font-medium text-neutral-800">
                    E-mail
                  </label>
                  <input
                    id="email-medico"
                    type="email"
                    value={emailMedico}
                    onChange={(e) => setEmailMedico(e.target.value)}
                    placeholder="email@cpqd.com.br"
                    className="h-11 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 text-sm text-neutral-900 outline-none transition-colors focus:border-[#31587F] focus:bg-white focus:ring-2 focus:ring-[#31587F]/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="senha-medico" className="text-sm font-medium text-neutral-800">
                    Senha
                  </label>
                  <div className="relative">
                    <input
                      id="senha-medico"
                      type={mostrarSenha ? 'text' : 'password'}
                      value={senhaMedico}
                      onChange={(e) => setSenhaMedico(e.target.value)}
                      placeholder="••••••"
                      className="h-11 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 pr-11 text-sm text-neutral-900 outline-none transition-colors focus:border-[#31587F] focus:bg-white focus:ring-2 focus:ring-[#31587F]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarSenha((v) => !v)}
                      aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-700"
                    >
                      {mostrarSenha ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                    </button>
                  </div>
                </div>

                {loginErro && (
                  <p className="text-sm text-red-600">
                    Informe e-mail e senha para iniciar o atendimento.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={onFechar}>
                Voltar
              </Button>
              <Button
                className="bg-brand-lime text-brand-lime-foreground hover:brightness-95"
                disabled={loginLoading}
                onClick={entrarEIniciar}
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  'Entrar e iniciar atendimento'
                )}
              </Button>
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
                onClick={() => setFase('qr')}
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
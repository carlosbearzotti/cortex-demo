'use client'

import { Bell, CheckCircle2, Eye, EyeOff, QrCode, ShieldCheck, XCircle } from 'lucide-react'
import QRCode from 'qrcode'
import jsQR from 'jsqr'
import { useEffect, useState } from 'react'

import { BarraStatus, CelularFrame } from '@/components/mobile/celular-frame'
import { Consentimento } from '@/components/mobile/consentimento'
import { CredencialCard } from '@/components/mobile/credencial-card'
import { MockCamera } from '@/components/mobile/mock-camera'
import { enviarCredencial } from '@/lib/credencial'
import type { CredencialPayload } from '@/lib/credencial'
import { PROFISSIONAIS } from '@/lib/profissional-store'
import type { ProfissionalInfo } from '@/lib/profissional-store'

type Fase = 'login' | 'consentimento' | 'home' | 'ler-qr' | 'credencial' | 'sucesso' | 'recusado'

interface Solicitacao {
  profissional: ProfissionalInfo
  paciente: string
}

function parseSolicitacao(conteudo: string): Solicitacao | null {
  const ehUrl = conteudo.startsWith('http://') || conteudo.startsWith('https://')
  const params = new URLSearchParams(
    ehUrl ? new URL(conteudo).search : conteudo.replace(/^\?/, ''),
  )
  const papel = params.get('papel')
  if (papel !== 'medico' && papel !== 'psicologo') return null
  const base = PROFISSIONAIS[papel]
  return {
    profissional: {
      papel,
      nome: params.get('profissional') || base.nome,
      especialidade: params.get('especialidade') || base.especialidade,
      documento: params.get('documento') || base.documento,
    },
    paciente: params.get('paciente') || '',
  }
}

function lerSolicitacao(): Solicitacao | null {
  return parseSolicitacao(window.location.search)
}

async function lerQrDaTela(): Promise<Solicitacao | null> {
  try {
    const conteudo = window.location.href
    const canvas = document.createElement('canvas')
    await QRCode.toCanvas(canvas, conteudo, {
      width: 320,
      margin: 1,
      errorCorrectionLevel: 'M',
    })
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const resultado = jsQR(data, width, height)
    if (!resultado?.data) return null
    return parseSolicitacao(resultado.data)
  } catch {
    return null
  }
}

function papelRotulo(papel: string) {
  return papel === 'medico' ? 'Médico' : 'Psicólogo'
}

export default function MobilePage() {
  const [fase, setFase] = useState<Fase>('login')
  const [pronto, setPronto] = useState(false)
  const [solicitacao, setSolicitacao] = useState<Solicitacao | null>(null)
  const [senhaVisivel, setSenhaVisivel] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)

  useEffect(() => {
    const modoDireto = new URLSearchParams(window.location.search).get('direto') === '1'
    setSolicitacao(lerSolicitacao())
    setFase(modoDireto ? 'credencial' : 'login')
    setPronto(true)
  }, [])

  useEffect(() => {
    if (fase !== 'ler-qr') return
    let ativo = true
    const timer = window.setTimeout(async () => {
      if (!ativo) return
      const lida = await lerQrDaTela()
      if (!ativo) return
      if (lida) {
        setSolicitacao(lida)
        console.info(
          `[SaudeID] QR decodificado: ${lida.profissional.nome} (${lida.profissional.documento})`,
        )
      }
      setFase('credencial')
    }, 2600)
    return () => {
      ativo = false
      window.clearTimeout(timer)
    }
  }, [fase])

  useEffect(() => {
    if (fase !== 'sucesso' && fase !== 'recusado') return
    const timer = window.setTimeout(() => window.close(), 1600)
    return () => window.clearTimeout(timer)
  }, [fase])

  function entrar() {
    setLoginLoading(true)
    window.setTimeout(() => {
      setLoginLoading(false)
      setFase('consentimento')
    }, 1200)
  }

  function autorizar() {
    if (!solicitacao) return
    const payload: CredencialPayload = {
      autorizado: true,
      profissional: solicitacao.profissional,
      paciente: solicitacao.paciente,
      enviadoEm: Date.now(),
    }
    enviarCredencial(payload)
    setFase('sucesso')
  }

  function recusar() {
    if (!solicitacao) return
    const payload: CredencialPayload = {
      autorizado: false,
      profissional: solicitacao.profissional,
      paciente: solicitacao.paciente,
      enviadoEm: Date.now(),
    }
    enviarCredencial(payload)
    setFase('recusado')
  }

  if (!pronto) return null

  return (
    <CelularFrame>
      <BarraStatus />

      {fase === 'login' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6">
          <img src="/5gsaude-logo.png" alt="5G Saúde" className="h-16 w-auto" />
          <h1 className="mt-3 text-xl font-bold text-neutral-900">5G Saúde</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Monitoramento Remoto de Colaboradores
          </p>

          <div className="mt-8 flex w-full flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">E-mail</label>
              <input
                type="email"
                defaultValue="maria.santos@cpqd.com.br"
                className="h-12 rounded-xl border border-neutral-300 bg-neutral-50 px-4 text-neutral-900 outline-none focus:border-[#31587F] focus:ring-2 focus:ring-[#31587F]/20"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">Senha</label>
              <div className="relative">
                <input
                  type={senhaVisivel ? 'text' : 'password'}
                  defaultValue="123456"
                  className="h-12 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-4 pr-12 text-neutral-900 outline-none focus:border-[#31587F] focus:ring-2 focus:ring-[#31587F]/20"
                />
                <button
                  type="button"
                  onClick={() => setSenhaVisivel((v) => !v)}
                  aria-label={senhaVisivel ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                >
                  {senhaVisivel ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={entrar}
            disabled={loginLoading}
            className="mt-8 h-12 w-full rounded-xl bg-[#31587F] text-base font-semibold text-white transition-colors hover:bg-[#3C78A2] disabled:opacity-60"
          >
            {loginLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>
      )}

      {fase === 'consentimento' && (
        <Consentimento
          onVoltar={() => setFase('login')}
          onAceitar={() => setFase('home')}
        />
      )}

      {fase === 'home' && (
        <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
          <div className="flex h-14 shrink-0 items-center justify-between bg-[#31587F] px-4">
            <img src="/5gsaude-logo.png" alt="5G Saúde" className="h-9 w-auto" />
            <span className="flex size-9 items-center justify-center rounded-full bg-white/15">
              <Bell className="size-5 text-white" />
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {solicitacao ? (
              <div className="flex flex-col gap-4">
                <p className="text-sm font-semibold text-neutral-600">Olá, Maria</p>

                <div className="rounded-2xl border border-[#B9D9F0] bg-[#EDF4FF] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#31587F]/10">
                      <ShieldCheck className="size-6 text-[#31587F]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-neutral-900">
                        Solicitação de credencial
                      </p>
                      <p className="text-sm text-neutral-600">
                        {solicitacao.profissional.nome} ({papelRotulo(solicitacao.profissional.papel)})
                        deseja acessar seu prontuário.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFase('ler-qr')}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#31587F] text-sm font-semibold text-white transition-colors hover:bg-[#3C78A2]"
                  >
                    <QrCode className="size-5" />
                    Ler QR Code
                  </button>
                </div>

                <p className="text-center text-xs text-neutral-500">
                  A solicitação foi enviada pelo profissional no atendimento.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <p className="text-sm font-semibold text-neutral-600">Olá, Maria</p>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm font-bold text-neutral-900">Sua agenda</p>
                  <p className="mt-1 text-sm text-neutral-600">
                    Nenhum evento programado para hoje.
                  </p>
                </div>
                <p className="text-center text-xs text-neutral-500">
                  Abra esta tela pela plataforma para simular a leitura do QR Code.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {fase === 'ler-qr' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center justify-between bg-black px-4">
            <p className="text-sm font-semibold text-white">Leitor de QR Code</p>
          </div>
          <MockCamera />
        </div>
      )}

      {fase === 'credencial' && solicitacao && (
        <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
          <div className="flex h-12 shrink-0 items-center px-4">
            <p className="text-base font-bold text-neutral-900">Autorização de acesso</p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
            <CredencialCard profissional={solicitacao.profissional} />

            <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
              <p className="text-sm font-bold text-neutral-900">Solicitação</p>
              <p className="mt-1 text-sm text-neutral-600">
                <span className="font-semibold">{solicitacao.profissional.nome}</span> solicita
                acesso ao prontuário de{' '}
                <span className="font-semibold">{solicitacao.paciente || 'Maria Oliveira Santos'}</span>{' '}
                para realizar o atendimento.
              </p>
            </div>

            <p className="mt-3 text-xs text-neutral-500">
              Ao autorizar, sua credencial de saúde é compartilhada de forma segura com o
              profissional.
            </p>
          </div>

          <div className="flex shrink-0 gap-3 border-t border-neutral-200 bg-white px-4 py-4">
            <button
              type="button"
              onClick={recusar}
              className="h-12 flex-1 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
            >
              Recusar
            </button>
            <button
              type="button"
              onClick={autorizar}
              className="h-12 flex-1 rounded-xl bg-[#31587F] text-sm font-semibold text-white transition-colors hover:bg-[#3C78A2]"
            >
              Autorizar
            </button>
          </div>
        </div>
      )}

      {fase === 'sucesso' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-[#E8F5E9]">
            <CheckCircle2 className="size-10 text-[#1D6F00]" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-neutral-900">
            Credencial compartilhada
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            O profissional já pode acessar o prontuário. Esta janela será fechada
            automaticamente.
          </p>
        </div>
      )}

      {fase === 'recusado' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-red-50">
            <XCircle className="size-10 text-red-500" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-neutral-900">Solicitação recusada</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Você não autorizou o compartilhamento da credencial. Esta janela será fechada
            automaticamente.
          </p>
        </div>
      )}
    </CelularFrame>
  )
}
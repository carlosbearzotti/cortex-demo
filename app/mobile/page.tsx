'use client'

import { ArrowLeft, Bell, CheckCircle2, Eye, EyeOff, XCircle } from 'lucide-react'
import QRCode from 'qrcode'
import jsQR from 'jsqr'
import { useEffect, useState } from 'react'

import { AbaAgenda } from '@/components/mobile/aba-agenda'
import { AbaAtendimento } from '@/components/mobile/aba-atendimento'
import { AbaCredenciais } from '@/components/mobile/aba-credenciais'
import { AbaPulseira } from '@/components/mobile/aba-pulseira'
import { Carteira } from '@/components/mobile/carteira'
import { BarraStatus, CelularFrame } from '@/components/mobile/celular-frame'
import { Consentimento } from '@/components/mobile/consentimento'
import { DetalheCredencial } from '@/components/mobile/detalhe-credencial'
import { LoginMedico } from '@/components/mobile/login-medico'
import { MockCamera } from '@/components/mobile/mock-camera'
import { NavegacaoAbas, type AbaMobile } from '@/components/mobile/navegacao-abas'
import { PedidoProva } from '@/components/mobile/pedido-prova'
import { type CredencialCarteira } from '@/lib/carteira'
import { enviarCredencial } from '@/lib/credencial'
import type { CredencialPayload } from '@/lib/credencial'
import { lerSolicitacao, parseSolicitacao, type Solicitacao } from '@/lib/solicitacao'

type Fase =
  | 'login'
  | 'consentimento'
  | 'home'
  | 'ler-qr'
  | 'pedido-prova'
  | 'sucesso'
  | 'recusado'
  | 'carteira'
  | 'detalhe-credencial'
  | 'login-medico'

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
 
export default function MobilePage() { 
  const [fase, setFase] = useState<Fase>('login')
  const [pronto, setPronto] = useState(false)
  const [solicitacao, setSolicitacao] = useState<Solicitacao | null>(null)
  const [aba, setAba] = useState<AbaMobile>('agenda')
  const [modoDireto, setModoDireto] = useState(false)
  const [fluxoCompartilhamento, setFluxoCompartilhamento] = useState(false)
  const [leituraFalhou, setLeituraFalhou] = useState(false)
  const [senhaVisivel, setSenhaVisivel] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)
  const [credencialEmDetalhe, setCredencialEmDetalhe] = useState<CredencialCarteira | null>(null)
  const [origemLeitor, setOrigemLeitor] = useState<'credenciais' | 'carteira'>('credenciais')
  const [origemDetalhe, setOrigemDetalhe] = useState<'credenciais' | 'carteira'>('credenciais')
  const [sessaoCredencial, setSessaoCredencial] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const modoDireto = params.get('direto') === '1'
    const compartilharDados = params.get('modo') === 'compartilhar-dados'
    setModoDireto(modoDireto)
    setFluxoCompartilhamento(compartilharDados)
    setSessaoCredencial(params.get('sessao'))
    setSolicitacao(lerSolicitacao())
    setFase(modoDireto ? 'pedido-prova' : 'login')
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
        setLeituraFalhou(false)
        console.info(
          `[RedeSaudeID] QR decodificado: ${lida.profissional.nome} (${lida.profissional.documento})`,
        )
        setFase('pedido-prova')
      } else {
        setLeituraFalhou(true)
        if (origemLeitor === 'carteira') {
          setFase('carteira')
          return
        }
        setAba('credenciais')
        setFase('home')
      }
    }, 2600)
    return () => {
      ativo = false
      window.clearTimeout(timer)
    }
  }, [fase, origemLeitor])

  useEffect(() => {
    if (fase !== 'sucesso' && fase !== 'recusado') return
    const timer = window.setTimeout(() => {
      if (fluxoCompartilhamento) {
        setSolicitacao(null)
        setAba('credenciais')
        setFase('home')
        return
      }
      setFase('carteira')
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [fase, fluxoCompartilhamento])

  function entrar() {
    setLoginLoading(true)
    window.setTimeout(() => {
      setLoginLoading(false)
      setFase('consentimento')
    }, 1200)
  }

  function aceitarConsentimento() {
    if (fluxoCompartilhamento && solicitacao) {
      setAba('credenciais')
    }
    setFase('home')
  }

  async function enviarRespostaCredencial(payload: CredencialPayload) {
    enviarCredencial(payload)
    if (!sessaoCredencial) return

    try {
      await fetch(`/api/credenciais/sessoes/${encodeURIComponent(sessaoCredencial)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
    } catch {
      console.warn('[RedeSaudeID] Não foi possível enviar a credencial para a sessão do QR.')
    }
  }

  function autorizar() {
    if (!solicitacao) return
    const payload: CredencialPayload = {
      autorizado: true,
      profissional: solicitacao.profissional,
      paciente: solicitacao.paciente,
      enviadoEm: Date.now(),
    }
    void enviarRespostaCredencial(payload)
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
    void enviarRespostaCredencial(payload)
    setFase('recusado')
  }

  function sairDaCarteira() {
    setSolicitacao(null)
    setCredencialEmDetalhe(null)
    setLeituraFalhou(false)
    setModoDireto(false)
    setFase('login-medico')
  }

  if (!pronto) return null

  return (
    <CelularFrame>
      <BarraStatus />

      {fase === 'login' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6">
          <img src="/rede-saude-logo.svg" alt="Rede Saúde" className="h-16 w-auto" />
          <h1 className="mt-3 text-xl font-bold text-neutral-900">Rede Saúde</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Monitoramento Remoto de Colaboradores
          </p>

          <div className="mt-8 flex w-full flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">E-mail</label>
              <input
                type="email"
                defaultValue="maria.santos@exemplo.com.br"
                className="h-12 rounded-xl border border-neutral-300 bg-neutral-50 px-4 text-base text-neutral-900 outline-none focus:border-[#31587F] focus:ring-2 focus:ring-[#31587F]/20"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-neutral-800">Senha</label>
              <div className="relative">
                <input
                  type={senhaVisivel ? 'text' : 'password'}
                  defaultValue="123456"
                  className="h-12 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-4 pr-12 text-base text-neutral-900 outline-none focus:border-[#31587F] focus:ring-2 focus:ring-[#31587F]/20"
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
          onAceitar={aceitarConsentimento}
        />
      )}

      {fase === 'home' && (
        <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
          <div className="flex h-14 shrink-0 items-center justify-between bg-[#31587F] px-4">
            <img src="/rede-saude-logo.svg" alt="Rede Saúde" className="h-9 w-auto" />
            <span className="flex size-9 items-center justify-center rounded-full bg-white/15">
              <Bell className="size-5 text-white" />
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            {aba === 'agenda' && <AbaAgenda />}
            {aba === 'pulseira' && <AbaPulseira />}
            {aba === 'atendimento' && <AbaAtendimento />}
            {aba === 'credenciais' && (
              <AbaCredenciais
                solicitacao={solicitacao}
                fluxoCompartilhamento={fluxoCompartilhamento}
                leituraFalhou={leituraFalhou}
                onLimparAviso={() => setLeituraFalhou(false)}
                onLerQr={() => setFase('ler-qr')}
                onVisualizarPedido={() => setFase('pedido-prova')}
                onAbrirCredencial={(credencial) => {
                  setOrigemDetalhe('credenciais')
                  setCredencialEmDetalhe(credencial)
                  setFase('detalhe-credencial')
                }}
              />
            )}
          </div>

          <NavegacaoAbas ativa={aba} onChange={setAba} />
        </div>
      )}

      {fase === 'ler-qr' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center justify-between bg-black px-4">
            <button
              type="button"
              onClick={() => {
                setLeituraFalhou(false)
                setAba('credenciais')
                setFase('home')
              }}
              aria-label="Voltar"
              className="text-white"
            >
              <ArrowLeft className="size-5" />
            </button>
            <p className="text-sm font-semibold text-white">Leitor de QR Code</p>
            <span className="w-5" />
          </div>
          <MockCamera />
        </div>
      )}

      {fase === 'pedido-prova' && solicitacao && (
        <PedidoProva
          solicitacao={solicitacao}
          modo={fluxoCompartilhamento ? 'dados-paciente' : 'credencial-profissional'}
          onVoltar={
            modoDireto
              ? undefined
              : () => {
                  setAba('credenciais')
                  setFase('home')
                }
          }
          onCompartilhar={autorizar}
          onRecusar={recusar}
        />
      )}

      {fase === 'carteira' && (
        <Carteira
          onAbrir={(credencial) => {
            setOrigemDetalhe('carteira')
            setCredencialEmDetalhe(credencial)
            setFase('detalhe-credencial')
          }}
          onLerCredencial={() => {
            setOrigemLeitor('carteira')
            setFase('ler-qr')
          }}
          onSair={sairDaCarteira}
        />
      )}

      {fase === 'detalhe-credencial' && credencialEmDetalhe && (
        <DetalheCredencial
          credencial={credencialEmDetalhe}
          onVoltar={() => {
            if (origemDetalhe === 'credenciais') {
              setAba('credenciais')
              setFase('home')
              return
            }
            setFase('carteira')
          }}
        />
      )}

      {fase === 'login-medico' && (
        <LoginMedico
          onEntrar={() => setFase('carteira')}
          onVoltar={() => setFase('login')}
        />
      )}

      {fase === 'sucesso' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-[#E8F5E9]">
            <CheckCircle2 className="size-10 text-[#1D6F00]" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-neutral-900">
            {fluxoCompartilhamento ? 'Dados compartilhados' : 'Credencial compartilhada'}
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            {fluxoCompartilhamento
              ? 'O profissional já pode acessar o atendimento. Voltando para suas credenciais...'
              : 'O profissional já pode acessar o prontuário. Abrindo o seu app...'}
          </p>
        </div>
      )}

      {fase === 'recusado' && (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-white px-6 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-red-50">
            <XCircle className="size-10 text-red-500" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-neutral-900">
            {fluxoCompartilhamento ? 'Compartilhamento recusado' : 'Solicitação recusada'}
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            {fluxoCompartilhamento
              ? 'Você não autorizou o compartilhamento dos dados. Voltando para suas credenciais...'
              : 'Você não autorizou o compartilhamento da credencial. Abrindo o seu app...'}
          </p>
        </div>
      )}
    </CelularFrame>
  )
}

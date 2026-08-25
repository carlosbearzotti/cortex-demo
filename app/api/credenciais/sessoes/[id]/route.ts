import { NextResponse } from 'next/server'

import { buscarCredencialSessao, salvarCredencialSessao } from '@/lib/credencial-sessoes'
import type { CredencialPayload } from '@/lib/credencial'

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params
  const payload = await buscarCredencialSessao(id)

  if (!payload) {
    return NextResponse.json({ credencial: null })
  }

  return NextResponse.json({ credencial: payload })
}

export async function POST(request: Request, { params }: RouteContext) {
  const { id } = await params
  const payload = (await request.json()) as CredencialPayload

  await salvarCredencialSessao(id, payload)

  return NextResponse.json({ ok: true })
}

import { Redis } from '@upstash/redis'

import type { CredencialPayload } from './credencial'

const SESSION_TTL_SECONDS = 60 * 10

const globalForCredenciais = globalThis as typeof globalThis & {
  __credenciaisSessoes?: Map<string, CredencialPayload>
}

const credenciaisSessoes =
  globalForCredenciais.__credenciaisSessoes ?? new Map<string, CredencialPayload>()

globalForCredenciais.__credenciaisSessoes = credenciaisSessoes

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN

  if (!url || !token) return null

  return new Redis({ url, token })
}

function getSessaoKey(id: string) {
  return `credencial:${id}`
}

export async function buscarCredencialSessao(id: string) {
  const redis = getRedis()
  if (!redis) return credenciaisSessoes.get(id) ?? null

  return redis.get<CredencialPayload>(getSessaoKey(id))
}

export async function salvarCredencialSessao(id: string, payload: CredencialPayload) {
  const redis = getRedis()
  if (!redis) {
    credenciaisSessoes.set(id, payload)
    return
  }

  await redis.set(getSessaoKey(id), payload, { ex: SESSION_TTL_SECONDS })
}

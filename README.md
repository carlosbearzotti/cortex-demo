# Cortex — Saúde Mental em foco

Protótipo de plataforma de acompanhamento em saúde mental, desenvolvido em equipe como demonstração de apresentação. Os dados são fictícios e não há backend obrigatório: o estado fica no navegador.

> Protótipo acadêmico. Não é um serviço oficial de nenhuma instituição.

## Funcionalidades

- **Painel de atendimentos:** quadro por etapa (não iniciado, em atendimento, concluído), busca por paciente e cadastro de novos pacientes.
- **Agendamento** e **atendimento online**.
- **Área do profissional:** acesso de médicos e psicólogos.
- **App do paciente (`/mobile`):** carteira de credenciais e leitor de QR Code para autorizar o acesso de um profissional ao atendimento.
- **Modo apresentação (`/apresentacao`):** QR Code para conduzir a demonstração entre o painel e o celular.

Para entrar no painel, informe qualquer e-mail e senha.

## Tecnologias

Next.js 16, React 19, TypeScript, Tailwind CSS 4 e shadcn/ui. A troca de credenciais entre dispositivos usa Upstash Redis quando configurado e, sem ele, memória do servidor.

## Executando localmente

```bash
pnpm install
pnpm dev
```

Acesse http://localhost:3000.

### Variáveis de ambiente (opcionais)

| Variável | Uso |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` / `KV_REST_API_URL` | Persistência das sessões de credencial entre dispositivos |
| `UPSTASH_REDIS_REST_TOKEN` / `KV_REST_API_TOKEN` | Token do Redis |

## Autores

Projeto desenvolvido em equipe por [carlosbearzotti](https://github.com/carlosbearzotti), [PedrohFaria14](https://github.com/PedrohFaria14) e [DunkArt08](https://github.com/DunkArt08).

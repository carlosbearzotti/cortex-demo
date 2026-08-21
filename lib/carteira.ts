"use client";

import { useEffect, useState } from "react";

import { MEDICO_MOCK, type ProfissionalInfo } from "@/lib/profissional-store";

export type TipoCredencialCarteira = "profissional" | "maioridade";

export interface CredencialCarteira {
  id: string;
  tipo: TipoCredencialCarteira;
  titulo: string;
  subtitulo: string;
  emissor: string;
  emitidaEm: string;
  validade: string;
  dados: { rotulo: string; valor: string }[];
}

export const CHAVE_CARTEIRA = "credenciais_carteira_5gsaude";

const CREDENCIAL_MAIORIDADE: CredencialCarteira = {
  id: "prova-maioridade",
  tipo: "maioridade",
  titulo: "Prova de maioridade",
  subtitulo: "Idade ≥ 18 anos",
  emissor: "Gov Digital",
  emitidaEm: "10/08/2026",
  validade: "Válida",
  dados: [
    { rotulo: "Titular", valor: "Maria Oliveira Santos" },
    { rotulo: "Atributo comprovado", valor: "Maior de idade (≥ 18 anos)" },
    { rotulo: "Método", valor: "Prova de conhecimento zero (mock)" },
    { rotulo: "Registro", valor: "GOV-BR-2026-001234" },
  ],
};

const CREDENCIAIS_PADRAO: CredencialCarteira[] = [credencialDeProfissional(MEDICO_MOCK), CREDENCIAL_MAIORIDADE];

function carregarCarteira(): CredencialCarteira[] {
  const bruto = localStorage.getItem(CHAVE_CARTEIRA);
  if (!bruto) return [...CREDENCIAIS_PADRAO];
  try {
    const dados = JSON.parse(bruto) as CredencialCarteira[];
    const ausentes = CREDENCIAIS_PADRAO.filter((padrao) => !dados.some((c) => c.id === padrao.id));
    return ausentes.length > 0 ? [...ausentes, ...dados] : dados;
  } catch {
    return [...CREDENCIAIS_PADRAO];
  }
}

function salvarCarteira(credenciais: CredencialCarteira[]) {
  localStorage.setItem(CHAVE_CARTEIRA, JSON.stringify(credenciais));
}

export function listarCredenciaisCarteira(): CredencialCarteira[] {
  return carregarCarteira();
}

export function salvarCredencialCarteira(credencial: CredencialCarteira) {
  const atuais = carregarCarteira();
  const semDuplicado = atuais.filter((c) => c.id !== credencial.id);
  salvarCarteira([credencial, ...semDuplicado]);
}

export function credencialDeProfissional(profissional: ProfissionalInfo): CredencialCarteira {
  const rotuloPapel = profissional.papel === "medico" ? "Médico" : "Psicólogo";
  return {
    id: `profissional-${profissional.documento}`,
    tipo: "profissional",
    titulo: `Credencial de ${rotuloPapel}`,
    subtitulo: `${profissional.nome} · ${profissional.especialidade}`,
    emissor: "CRP · Saúde iD",
    emitidaEm: "10/08/2026",
    validade: "10/08/2027",
    dados: [
      { rotulo: "Nome", valor: profissional.nome },
      { rotulo: "Especialidade", valor: profissional.especialidade },
      { rotulo: "Documento", valor: profissional.documento },
      { rotulo: "Papel", valor: rotuloPapel },
      { rotulo: "Verificação", valor: "Credencial verificada" },
    ],
  };
}

export function useCarteira() {
  const [credenciais, setCredenciais] = useState<CredencialCarteira[]>(() => carregarCarteira());

  useEffect(() => {
    const aoReceber = (e: StorageEvent) => {
      if (e.key !== CHAVE_CARTEIRA) return;
      if (e.newValue == null) {
        setCredenciais([...CREDENCIAIS_PADRAO]);
        return;
      }
      try {
        setCredenciais(JSON.parse(e.newValue) as CredencialCarteira[]);
      } catch {
        setCredenciais([...CREDENCIAIS_PADRAO]);
      }
    };
    window.addEventListener("storage", aoReceber);
    return () => window.removeEventListener("storage", aoReceber);
  }, []);

  return credenciais;
}

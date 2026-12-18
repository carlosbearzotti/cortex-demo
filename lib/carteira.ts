"use client";

import { useEffect, useState } from "react";

import type { LaudoPsicologico } from "@/lib/prontuario-store";
import { MEDICO_MOCK, PSICOLOGO_MOCK, type ProfissionalInfo } from "@/lib/profissional-store";

export type TipoCredencialCarteira =
  | "profissional"
  | "maioridade"
  | "receita"
  | "convenio"
  | "sus"
  | "resumo-clinico"
  | "laudo-psicologico"
  | "tipo-sanguineo"
  | "emergencia";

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

export const CHAVE_CARTEIRA_PACIENTE = "credenciais_paciente_redesaude";
export const CHAVE_CARTEIRA_PROFISSIONAL = "credenciais_profissional_redesaude";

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

const CREDENCIAL_RECEITA: CredencialCarteira = {
  id: "receita-psicologica-001",
  tipo: "receita",
  titulo: "Receita Psicológica",
  subtitulo: "Ansiedonil 50mg · Dra. Ana Souza",
  emissor: "CRP · Rede Saúde ID",
  emitidaEm: "25/08/2026",
  validade: "25/09/2026",
  dados: [
    { rotulo: "Paciente", valor: "Maria Oliveira Santos" },
    { rotulo: "Medicamento", valor: "Ansiedonil 50mg" },
    { rotulo: "Posologia", valor: "1 comprimido ao dia, pela manhã" },
    { rotulo: "Profissional", valor: "Dra. Ana Souza · CRP-06 12345" },
    { rotulo: "Especialidade", valor: "Psicóloga Clínica" },
    { rotulo: "Validade", valor: "30 dias a partir da emissão" },
  ],
};

const CREDENCIAL_CONVENIO: CredencialCarteira = {
  id: "convenio-vidamais-corporativo",
  tipo: "convenio",
  titulo: "Convênio Médico",
  subtitulo: "Vida+ Saúde Corporativa · Plano Essencial",
  emissor: "Vida+ Saúde · Rede Saúde ID",
  emitidaEm: "01/01/2026",
  validade: "31/12/2026",
  dados: [
    { rotulo: "Titular", valor: "Maria Oliveira Santos" },
    { rotulo: "Operadora", valor: "Vida+ Saúde Corporativa" },
    { rotulo: "Plano", valor: "Essencial Empresarial" },
    { rotulo: "Carteirinha", valor: "0000 1234 5678 9012" },
    { rotulo: "Abrangência", valor: "Nacional" },
  ],
};

const CREDENCIAL_SUS: CredencialCarteira = {
  id: "cartao-saude-publica-maria",
  tipo: "sus",
  titulo: "Cartão de Saúde Pública",
  subtitulo: "CNS 898 0012 3456 7890",
  emissor: "Rede Saúde · Saúde Pública",
  emitidaEm: "12/03/2024",
  validade: "Válida",
  dados: [
    { rotulo: "Titular", valor: "Maria Oliveira Santos" },
    { rotulo: "CNS", valor: "898 0012 3456 7890" },
    { rotulo: "Município", valor: "São Paulo/SP" },
    { rotulo: "Unidade referência", valor: "UBS Jardim Paulista" },
  ],
};

const CREDENCIAL_RESUMO_CLINICO: CredencialCarteira = {
  id: "resumo-clinico-maria",
  tipo: "resumo-clinico",
  titulo: "Resumo Clínico",
  subtitulo: "Condições e alertas autorizados",
  emissor: "Rede Saúde · Cortex",
  emitidaEm: "28/08/2026",
  validade: "Atualizado hoje",
  dados: [
    { rotulo: "Paciente", valor: "Maria Oliveira Santos" },
    { rotulo: "Condições", valor: "Ansiedade; Hipertensão" },
    { rotulo: "Alergias", valor: "Nenhuma alergia informada" },
    { rotulo: "Última medição", valor: "PA 124/82 mmHg · FC 76 bpm" },
    { rotulo: "Observação", valor: "Acompanhamento psicológico em andamento" },
  ],
};

const CREDENCIAL_TIPO_SANGUINEO: CredencialCarteira = {
  id: "tipo-sanguineo-maria",
  tipo: "tipo-sanguineo",
  titulo: "Tipo Sanguíneo",
  subtitulo: "O+ · fator Rh positivo",
  emissor: "Laboratório São Lucas",
  emitidaEm: "18/05/2025",
  validade: "Válida",
  dados: [
    { rotulo: "Paciente", valor: "Maria Oliveira Santos" },
    { rotulo: "ABO", valor: "O" },
    { rotulo: "Rh", valor: "Positivo" },
    { rotulo: "Resultado", valor: "O+" },
    { rotulo: "Laudo", valor: "LAB-SL-2025-77421" },
  ],
};

const CREDENCIAL_EMERGENCIA: CredencialCarteira = {
  id: "contato-emergencia-maria",
  tipo: "emergencia",
  titulo: "Contato de Emergência",
  subtitulo: "Paulo Santos · esposo",
  emissor: "Rede Saúde ID",
  emitidaEm: "20/08/2026",
  validade: "Atualizada",
  dados: [
    { rotulo: "Paciente", valor: "Maria Oliveira Santos" },
    { rotulo: "Contato", valor: "Paulo Santos" },
    { rotulo: "Relação", valor: "Esposo" },
    { rotulo: "Telefone", valor: "(11) 98888-1122" },
    { rotulo: "Prioridade", valor: "Contato principal" },
  ],
};

const CREDENCIAIS_PACIENTE_PADRAO: CredencialCarteira[] = [
  CREDENCIAL_MAIORIDADE,
  CREDENCIAL_CONVENIO,
  CREDENCIAL_SUS,
  CREDENCIAL_RESUMO_CLINICO,
  CREDENCIAL_TIPO_SANGUINEO,
  CREDENCIAL_EMERGENCIA,
  CREDENCIAL_RECEITA,
];

const CREDENCIAIS_PROFISSIONAL_PADRAO: CredencialCarteira[] = [
  credencialDeProfissional(MEDICO_MOCK),
  credencialDeProfissional(PSICOLOGO_MOCK),
];

function carregarCarteira(chave: string, padrao: CredencialCarteira[]): CredencialCarteira[] {
  const bruto = localStorage.getItem(chave);
  if (!bruto) return [...padrao];
  try {
    const dados = JSON.parse(bruto) as CredencialCarteira[];
    const ausentes = padrao.filter((credencial) => !dados.some((c) => c.id === credencial.id));
    return ausentes.length > 0 ? [...ausentes, ...dados] : dados;
  } catch {
    return [...padrao];
  }
}

function salvarCarteira(chave: string, credenciais: CredencialCarteira[]) {
  localStorage.setItem(chave, JSON.stringify(credenciais));
}

export function listarCredenciaisPaciente(): CredencialCarteira[] {
  return carregarCarteira(CHAVE_CARTEIRA_PACIENTE, CREDENCIAIS_PACIENTE_PADRAO);
}

export function listarCredenciaisProfissional(): CredencialCarteira[] {
  return carregarCarteira(CHAVE_CARTEIRA_PROFISSIONAL, CREDENCIAIS_PROFISSIONAL_PADRAO);
}

export function salvarCredencialPaciente(credencial: CredencialCarteira) {
  const atuais = listarCredenciaisPaciente();
  const semDuplicado = atuais.filter((c) => c.id !== credencial.id);
  salvarCarteira(CHAVE_CARTEIRA_PACIENTE, [credencial, ...semDuplicado]);
}

export function salvarCredencialProfissional(credencial: CredencialCarteira) {
  const atuais = listarCredenciaisProfissional();
  const semDuplicado = atuais.filter((c) => c.id !== credencial.id);
  salvarCarteira(CHAVE_CARTEIRA_PROFISSIONAL, [credencial, ...semDuplicado]);
}

export function credencialDeProfissional(profissional: ProfissionalInfo): CredencialCarteira {
  const rotuloPapel = profissional.papel === "medico" ? "Médico" : "Psicólogo";
  return {
    id: `profissional-${profissional.documento}`,
    tipo: "profissional",
    titulo: `Credencial de ${rotuloPapel}`,
    subtitulo: `${profissional.nome} · ${profissional.especialidade}`,
    emissor: "CRP · Rede Saúde ID",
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

export function credencialDeReceita(receita: {
  medicamento: string;
  posologia: string;
  profissional: ProfissionalInfo;
  data: string;
  validade: string;
}): CredencialCarteira {
  return {
    id: `receita-${receita.profissional.documento}-${receita.data}`,
    tipo: "receita",
    titulo: `Receita ${receita.profissional.papel === "medico" ? "Médica" : "Psicológica"}`,
    subtitulo: `${receita.medicamento} · ${receita.profissional.nome}`,
    emissor: `${receita.profissional.papel === "medico" ? "CRM" : "CRP"} · Rede Saúde ID`,
    emitidaEm: receita.data,
    validade: receita.validade,
    dados: [
      { rotulo: "Medicamento", valor: receita.medicamento },
      { rotulo: "Posologia", valor: receita.posologia },
      { rotulo: "Profissional", valor: `${receita.profissional.nome} · ${receita.profissional.documento}` },
      { rotulo: "Especialidade", valor: receita.profissional.especialidade },
      { rotulo: "Validade", valor: receita.validade },
    ],
  };
}

export function credencialDeLaudoPsicologico({
  laudo,
  paciente,
  profissional,
}: {
  laudo: LaudoPsicologico;
  paciente: string;
  profissional: ProfissionalInfo;
}): CredencialCarteira {
  return {
    id: `laudo-psicologico-${profissional.documento}-${laudo.data}`,
    tipo: "laudo-psicologico",
    titulo: "Laudo Psicológico",
    subtitulo: `${laudo.diagnosticoCid} · ${profissional.nome}`,
    emissor: "CRP · Rede Saúde ID",
    emitidaEm: laudo.data,
    validade: "Documento vigente",
    dados: [
      { rotulo: "Paciente", valor: paciente },
      { rotulo: "Motivo", valor: laudo.motivo },
      { rotulo: "Observações clínicas", valor: laudo.observacoesClinicas },
      { rotulo: "Diagnóstico CID", valor: laudo.diagnosticoCid },
      { rotulo: "Conduta", valor: laudo.conduta },
      { rotulo: "Profissional", valor: `${profissional.nome} · ${profissional.documento}` },
      { rotulo: "Especialidade", valor: profissional.especialidade },
      { rotulo: "Assinatura", valor: laudo.assinaturaProfissional },
    ],
  };
}

export function useCarteira() {
  const [credenciais, setCredenciais] = useState<CredencialCarteira[]>(() =>
    listarCredenciaisPaciente(),
  );

  useEffect(() => {
    const aoReceber = (e: StorageEvent) => {
      if (e.key !== CHAVE_CARTEIRA_PACIENTE) return;
      if (e.newValue == null) {
        setCredenciais([...CREDENCIAIS_PACIENTE_PADRAO]);
        return;
      }
      try {
        setCredenciais(JSON.parse(e.newValue) as CredencialCarteira[]);
      } catch {
        setCredenciais([...CREDENCIAIS_PACIENTE_PADRAO]);
      }
    };
    window.addEventListener("storage", aoReceber);
    return () => window.removeEventListener("storage", aoReceber);
  }, []);

  return credenciais;
}

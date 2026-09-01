'use client'

import { useSyncExternalStore } from 'react'

import { getProfissionalAtual } from './profissional-store'

export interface Alteracao {
  id: string
  aba: string
  rotulo: string
  de: string
  para: string
  quando: number
}

export interface LaudoPsicologico {
  motivo: string
  observacoesClinicas: string
  diagnosticoCid: string
  conduta: string
  data: string
  assinaturaProfissional: string
}

export interface ResumoAtendimento {
  id: string
  tipo: string
  data: string
  observacoes: string
  alteracoes: Alteracao[]
  profissional?: string
  papel?: string
  criadoEm: number
  laudo?: LaudoPsicologico
}

export interface MedicamentoItem {
  id: string
  nome: string
  apelido: string
  posologia: string
  recomendacao: string
}

export interface TarefaItem {
  id: string
  tipo: string
  frequencia: string
  horarios: string
}

export interface ProfissionalItem {
  id: string
  nome: string
  telefone: string
  especialidade: string
}

interface CampoMeta {
  aba: string
  rotulo: string
}

export const CORES_ABAS: Record<string, { bg: string; texto: string }> = {
  'Questionário': { bg: '#EDF4FF', texto: '#01496A' },
  'Saúde': { bg: '#E0F2F1', texto: '#00897B' },
  'Monitoramento': { bg: '#EFE7F8', texto: '#4007A5' },
  'Atendimentos periódicos': { bg: '#FFF1DD', texto: '#672409' },
  'Medicamentos': { bg: '#F1F9E7', texto: '#1D6F00' },
  'Tarefas não farmacológicas': { bg: '#FCE7F3', texto: '#9D174D' },
  'Profissionais': { bg: '#E0F2FE', texto: '#075985' },
  'Geral': { bg: '#F3F4F6', texto: '#374151' },
}

export function corDaAba(aba: string) {
  return CORES_ABAS[aba] ?? { bg: '#EDF4FF', texto: '#01496A' }
}

const CAMPOS_META: Record<string, CampoMeta> = {
  q_circ_abdominal: { aba: 'Questionário', rotulo: 'Circunferência abdominal' },
  q_pa_sistolica: { aba: 'Questionário', rotulo: 'Pressão arterial - Sistólica' },
  q_pa_diastolica: { aba: 'Questionário', rotulo: 'Pressão arterial - Diastólica' },
  q_data_afericao: { aba: 'Questionário', rotulo: 'Data da aferição' },
  q_freq_afericao: { aba: 'Questionário', rotulo: 'Frequência de aferição' },
  q_usa_med_hipertensao: { aba: 'Questionário', rotulo: 'Usa medicamentos para hipertensão?' },
  q_acompanhamento_regular: { aba: 'Questionário', rotulo: 'Faz acompanhamento médico regular?' },
  q_pratica_atividade: { aba: 'Questionário', rotulo: 'Pratica atividade física regularmente?' },
  q_tipo_atividade: { aba: 'Questionário', rotulo: 'Tipo da atividade e frequência' },
  q_alimentacao: { aba: 'Questionário', rotulo: 'Como avalia sua alimentação?' },
  q_sono: { aba: 'Questionário', rotulo: 'Média de sono por noite' },
  q_agua: { aba: 'Questionário', rotulo: 'Ingestão de água por dia' },
  q_estresse: { aba: 'Questionário', rotulo: 'Nível de estresse percebido (0–10)' },
  q_bem_estar: { aba: 'Questionário', rotulo: 'Percepção de bem-estar geral (0–10)' },
  q_programas_corporativos: {
    aba: 'Questionário',
    rotulo: 'Participa de programas corporativos de saúde?',
  },
  q_historico_familiar: {
    aba: 'Questionário',
    rotulo: 'Histórico familiar de doença cardiovascular precoce?',
  },
  q_fumo: { aba: 'Questionário', rotulo: 'Você possui o hábito de fumar?' },
  q_alcool: { aba: 'Questionário', rotulo: 'Você possui o hábito de ingerir bebida alcoólica?' },
  q_data_diagnostico: { aba: 'Questionário', rotulo: 'Data do diagnóstico' },
  q_media_pa_sistolica: { aba: 'Questionário', rotulo: 'Média da pressão arterial Sistólica' },
  q_media_pa_diastolica: { aba: 'Questionário', rotulo: 'Média da pressão arterial Diastólica' },
  q_local_afericao: { aba: 'Questionário', rotulo: 'Local de aferição' },
  q_episodios_graves: {
    aba: 'Questionário',
    rotulo: 'Episódios graves ou internação no último ano?',
  },
  q_acomp_regular_2: { aba: 'Questionário', rotulo: 'Faz acompanhamento médico regular?' },

  m_modelo_pulseira: { aba: 'Monitoramento', rotulo: 'Modelo da pulseira' },
  m_wearable_ativo: { aba: 'Monitoramento', rotulo: 'Dispositivo wearable ativo?' },
  m_pa_ativo: { aba: 'Monitoramento', rotulo: 'Pressão arterial - acompanhar' },
  m_pa_sis_alarme: { aba: 'Monitoramento', rotulo: 'Pressão arterial Sistólica - Maior ou igual' },
  m_pa_sis_desejavel: {
    aba: 'Monitoramento',
    rotulo: 'Pressão arterial Sistólica - Menor ou igual',
  },
  m_pa_dia_alarme: { aba: 'Monitoramento', rotulo: 'Pressão arterial Diastólica - Maior que' },
  m_pa_dia_desejavel: {
    aba: 'Monitoramento',
    rotulo: 'Pressão arterial Diastólica - Menor ou igual',
  },
  m_pa_frequencia: { aba: 'Monitoramento', rotulo: 'Pressão arterial - Frequência de medida' },
  m_pa_horarios: { aba: 'Monitoramento', rotulo: 'Pressão arterial - Horários' },
  m_glice_ativo: { aba: 'Monitoramento', rotulo: 'Glicemia - acompanhar' },
  m_glice_menor_alarme: { aba: 'Monitoramento', rotulo: 'Glicemia - Menor que (alarme)' },
  m_glice_maior_alarme: { aba: 'Monitoramento', rotulo: 'Glicemia - Maior que (alarme)' },
  m_glice_entre: { aba: 'Monitoramento', rotulo: 'Glicemia - Entre (desejável)' },
  m_glice_e: { aba: 'Monitoramento', rotulo: 'Glicemia - e (desejável)' },
  m_glice_frequencia: { aba: 'Monitoramento', rotulo: 'Glicemia - Frequência de medida' },
  m_glice_horarios: { aba: 'Monitoramento', rotulo: 'Glicemia - Horários' },
  m_fc_ativo: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - acompanhar' },
  m_fc_menor: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - Menor que (alarme)' },
  m_fc_maior: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - Maior que (alarme)' },
  m_fc_entre: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - Entre (desejável)' },
  m_fc_e: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - e (desejável)' },
  m_fc_frequencia: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - Frequência de medida' },
  m_fc_horarios: { aba: 'Monitoramento', rotulo: 'Frequência cardíaca - Horários' },
  m_oxi_ativo: { aba: 'Monitoramento', rotulo: 'Oximetria - acompanhar' },
  m_oxi_menor: { aba: 'Monitoramento', rotulo: 'Oximetria - Menor que (alarme)' },
  m_oxi_maior: { aba: 'Monitoramento', rotulo: 'Oximetria - Maior ou igual (desejável)' },
  m_oxi_frequencia: { aba: 'Monitoramento', rotulo: 'Oximetria - Frequência de medida' },
  m_oxi_horarios: { aba: 'Monitoramento', rotulo: 'Oximetria - Horários' },
  m_temp_ativo: { aba: 'Monitoramento', rotulo: 'Temperatura corporal - acompanhar' },
  m_temp_maior: { aba: 'Monitoramento', rotulo: 'Temperatura corporal - Maior ou igual' },
  m_temp_menor: { aba: 'Monitoramento', rotulo: 'Temperatura corporal - Menor ou igual' },
  m_temp_frequencia: { aba: 'Monitoramento', rotulo: 'Temperatura corporal - Frequência de medida' },
  m_temp_horarios: { aba: 'Monitoramento', rotulo: 'Temperatura corporal - Horários' },
  m_qualidade_sono: { aba: 'Monitoramento', rotulo: 'Qualidade do sono' },
  m_quantidade_passos: { aba: 'Monitoramento', rotulo: 'Quantidade de passos' },

  ap_periodicidade: { aba: 'Atendimentos periódicos', rotulo: 'Periodicidade' },
  ap_horario: { aba: 'Atendimentos periódicos', rotulo: 'Melhor horário para o atendimento' },

  g_observacoes_entrevista: {
    aba: 'Geral',
    rotulo: 'Observações da última entrevista',
  },
}

const VALORES_INICIAIS: Record<string, string> = {
  q_circ_abdominal: '92',
  q_pa_sistolica: '135',
  q_pa_diastolica: '85',
  q_data_afericao: '14/08/2026',
  q_freq_afericao: 'Semanal',
  q_usa_med_hipertensao: 'Sim',
  q_acompanhamento_regular: 'Sim',
  q_pratica_atividade: 'Sim',
  q_tipo_atividade: 'Caminhada, 3x por semana, 30 min',
  q_alimentacao: 'Regular (mistura de alimentos frescos e industrializados)',
  q_sono: '7',
  q_agua: '2',
  q_estresse: '5',
  q_bem_estar: '7',
  q_programas_corporativos: 'Não',
  q_historico_familiar: 'Sim',
  q_fumo: 'Nunca fumou',
  q_alcool: 'Ocasional',
  q_data_diagnostico: '10/05/2024',
  q_tempo_diagnostico: '2 anos, 3 meses',
  q_media_pa_sistolica: '135',
  q_media_pa_diastolica: '85',
  q_nivel_risco: 'Moderado',
  q_local_afericao: 'Casa',
  q_episodios_graves: 'Não',
  q_acomp_regular_2: 'Sim',

  m_modelo_pulseira: 'Galaxy Fit 3',
  m_wearable_ativo: 'Sim',
  m_pa_ativo: 'Sim',
  m_pa_sis_alarme: '140',
  m_pa_sis_desejavel: '120',
  m_pa_dia_alarme: '90',
  m_pa_dia_desejavel: '80',
  m_pa_frequencia: 'Diariamente',
  m_pa_horarios: '08:00,20:00',
  m_glice_ativo: 'Sim',
  m_glice_menor_alarme: '70',
  m_glice_maior_alarme: '180',
  m_glice_entre: '70',
  m_glice_e: '130',
  m_glice_frequencia: 'Diariamente',
  m_glice_horarios: '07:00,12:00,19:00',
  m_fc_ativo: 'Sim',
  m_fc_menor: '50',
  m_fc_maior: '120',
  m_fc_entre: '60',
  m_fc_e: '100',
  m_fc_frequencia: 'Diariamente',
  m_fc_horarios: '08:00',
  m_oxi_ativo: 'Sim',
  m_oxi_menor: '90',
  m_oxi_maior: '95',
  m_oxi_frequencia: 'Diariamente',
  m_oxi_horarios: '08:00',
  m_temp_ativo: 'Não',
  m_temp_maior: '37,8',
  m_temp_menor: '36,8',
  m_temp_frequencia: 'Diariamente',
  m_temp_horarios: '08:00',
  m_qualidade_sono: 'Sim',
  m_quantidade_passos: 'Sim',

  s_condicoes: 'Hipertensão arterial,Ansiedade,Dislipidemia (colesterol alto)',
  ap_periodicidade: 'Semanal',
  ap_horario: '09:00',
  ap_dias: 'Segunda-feira,Quarta-feira,Sexta-feira',
  g_observacoes_entrevista:
    'Paciente relatou que está seguindo a recomendação médica e praticando caminhadas diárias de 30 minutos. Sem queixas relevantes no momento.',
}

const MEDICAMENTOS_INICIAIS: MedicamentoItem[] = [
  {
    id: 'med-1',
    nome: 'Losartana',
    apelido: 'Pressão',
    posologia:
      '50 mg comprimido, Diariamente, às 08:00, Início: 01/08/2026 até 31/12/2026',
    recomendacao: 'Após a refeição',
  },
  {
    id: 'med-2',
    nome: 'Metformina',
    apelido: 'Diabetes',
    posologia:
      '500 mg comprimido, Diariamente, às 07:00 e 19:00, Início: 15/07/2026',
    recomendacao: 'Durante a refeição',
  },
]

const TAREFAS_INICIAIS: TarefaItem[] = [
  { id: 'tar-1', tipo: 'Caminhada', frequencia: 'Diariamente', horarios: '07:00' },
  {
    id: 'tar-2',
    tipo: 'Beber água',
    frequencia: 'Diariamente',
    horarios: '09:00, 12:00, 15:00, 18:00',
  },
]

const PROFISSIONAIS_INICIAIS: ProfissionalItem[] = [
  {
    id: 'pro-1',
    nome: 'Dra. Ana Souza',
    telefone: '(11) 98888-0001',
    especialidade: 'Cardiologia',
  },
  {
    id: 'pro-2',
    nome: 'Dr. Bruno Lima',
    telefone: '(11) 97777-0002',
    especialidade: 'Clínica Médica',
  },
]

interface EstadoUsuario {
  valores: Record<string, string>
  medicamentos: MedicamentoItem[]
  tarefas: TarefaItem[]
  profissionais: ProfissionalItem[]
  resumos: ResumoAtendimento[]
}

const USUARIO_PADRAO = 'paciente-agendamento'

const RESUMOS_SEMEADOS: ResumoAtendimento[] = [
  {
    id: 'res-seed-1',
    tipo: 'Atendimento online',
    data: '12/08/2026',
    observacoes:
      'Paciente relatou melhora na disposição e adesão às caminhadas. PA 135/85 mmHg, sem intercorrências. Orientada a manter rotina atual.',
    profissional: 'Dr. Carlos Almeida · Clínico Geral',
    papel: 'medico',
    alteracoes: [
      {
        id: 'res-seed-1a',
        aba: 'Atendimentos periódicos',
        rotulo: 'Periodicidade',
        de: 'Quinzenal',
        para: 'Semanal',
        quando: 1,
      },
    ],
    criadoEm: 1,
  },
  {
    id: 'res-seed-2',
    tipo: 'Atendimento online',
    data: '08/08/2026',
    observacoes:
      'Acompanhamento de rotina. Paciente iniciou caminhadas diárias de 30 minutos e segue medicação conforme prescrito. Sem queixas.',
    profissional: 'Dra. Ana Souza · Psicóloga Clínica',
    papel: 'psicologo',
    alteracoes: [
      {
        id: 'res-seed-2a',
        aba: 'Questionário',
        rotulo: 'Pratica atividade física regularmente?',
        de: 'Não',
        para: 'Sim',
        quando: 2,
      },
      {
        id: 'res-seed-2b',
        aba: 'Questionário',
        rotulo: 'Tipo da atividade e frequência',
        de: '(vazio)',
        para: 'Caminhada, 3x por semana, 30 min',
        quando: 3,
      },
    ],
    criadoEm: 2,
  },
]

const estados = new Map<string, EstadoUsuario>()
let usuarioAtivoId: string | null = null
let alteracoesSessao: Alteracao[] = []
let sessaoTicketId: string | null = null

function estadoDoUsuario(userId: string): EstadoUsuario {
  let estado = estados.get(userId)
  if (!estado) {
    estado = {
      valores: { ...VALORES_INICIAIS },
      medicamentos: MEDICAMENTOS_INICIAIS.map((m) => ({ ...m })),
      tarefas: TAREFAS_INICIAIS.map((t) => ({ ...t })),
      profissionais: PROFISSIONAIS_INICIAIS.map((p) => ({ ...p })),
      resumos:
        userId === USUARIO_PADRAO
          ? RESUMOS_SEMEADOS.map((r) => ({
              ...r,
              alteracoes: r.alteracoes.map((a) => ({ ...a })),
            }))
          : [],
    }
    estados.set(userId, estado)
  }
  return estado
}

function estadoAtivo(): EstadoUsuario {
  return estadoDoUsuario(usuarioAtivoId ?? USUARIO_PADRAO)
}

interface Snapshot {
  valores: Record<string, string>
  alteracoesSessao: Alteracao[]
  resumos: ResumoAtendimento[]
  medicamentos: MedicamentoItem[]
  tarefas: TarefaItem[]
  profissionais: ProfissionalItem[]
}

function construirSnapshot(): Snapshot {
  const estado = estadoAtivo()
  return {
    valores: { ...estado.valores },
    alteracoesSessao: [...alteracoesSessao],
    resumos: [...estado.resumos],
    medicamentos: [...estado.medicamentos],
    tarefas: [...estado.tarefas],
    profissionais: [...estado.profissionais],
  }
}

let snapshot = construirSnapshot()
const ouvintes = new Set<() => void>()

function notificar() {
  snapshot = construirSnapshot()
  ouvintes.forEach((fn) => fn())
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

function formatarDataHoje() {
  return new Date().toLocaleDateString('pt-BR')
}

function registrarAlteracao(aba: string, rotulo: string, de: string, para: string) {
  alteracoesSessao = [
    ...alteracoesSessao,
    { id: gerarId(), aba, rotulo, de, para, quando: Date.now() },
  ]
}

function getLista(campo: string) {
  return (estadoAtivo().valores[campo] ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function getValor(campo: string) {
  return estadoAtivo().valores[campo] ?? ''
}

export function getListaValores(campo: string) {
  return getLista(campo)
}

export function setValor(campo: string, valor: string) {
  const estado = estadoAtivo()
  const atual = estado.valores[campo] ?? ''
  const proximo = String(valor)
  if (atual === proximo) return
  estado.valores = { ...estado.valores, [campo]: proximo }
  const meta = CAMPOS_META[campo]
  if (meta) {
    registrarAlteracao(meta.aba, meta.rotulo, atual || '(vazio)', proximo || '(vazio)')
  }
  notificar()
}

export function alternarCondicao(condicao: string) {
  const estado = estadoAtivo()
  const atual = getLista('s_condicoes')
  const existe = atual.includes(condicao)
  const proximo = existe ? atual.filter((c) => c !== condicao) : [...atual, condicao]
  estado.valores = { ...estado.valores, s_condicoes: proximo.join(',') }
  registrarAlteracao(
    'Saúde',
    condicao,
    existe ? '(presente)' : '(não constava)',
    existe ? '(removida)' : '(adicionada)',
  )
  notificar()
}

export function alternarDia(dia: string) {
  const estado = estadoAtivo()
  const atual = getLista('ap_dias')
  const existe = atual.includes(dia)
  const proximo = existe ? atual.filter((d) => d !== dia) : [...atual, dia]
  estado.valores = { ...estado.valores, ap_dias: proximo.join(',') }
  registrarAlteracao(
    'Atendimentos periódicos',
    `Dia da semana: ${dia}`,
    existe ? '(selecionado)' : '(não selecionado)',
    existe ? '(removido)' : '(selecionado)',
  )
  notificar()
}

export function adicionarMedicamento(item: Omit<MedicamentoItem, 'id'>) {
  const estado = estadoAtivo()
  estado.medicamentos = [...estado.medicamentos, { ...item, id: gerarId() }]
  registrarAlteracao(
    'Medicamentos',
    `Medicamento ${item.nome}`,
    '(sem registro)',
    '(adicionado)',
  )
  notificar()
}

export function removerMedicamento(id: string) {
  const estado = estadoAtivo()
  const item = estado.medicamentos.find((m) => m.id === id)
  if (!item) return
  estado.medicamentos = estado.medicamentos.filter((m) => m.id !== id)
  registrarAlteracao('Medicamentos', `Medicamento ${item.nome}`, '(registrado)', '(removido)')
  notificar()
}

export function adicionarTarefa(item: Omit<TarefaItem, 'id'>) {
  const estado = estadoAtivo()
  estado.tarefas = [...estado.tarefas, { ...item, id: gerarId() }]
  registrarAlteracao('Tarefas não farmacológicas', `Tarefa ${item.tipo}`, '(sem registro)', '(adicionada)')
  notificar()
}

export function removerTarefa(id: string) {
  const estado = estadoAtivo()
  const item = estado.tarefas.find((t) => t.id === id)
  if (!item) return
  estado.tarefas = estado.tarefas.filter((t) => t.id !== id)
  registrarAlteracao(
    'Tarefas não farmacológicas',
    `Tarefa ${item.tipo}`,
    '(registrada)',
    '(removida)',
  )
  notificar()
}

export function adicionarProfissional(item: Omit<ProfissionalItem, 'id'>) {
  const estado = estadoAtivo()
  estado.profissionais = [...estado.profissionais, { ...item, id: gerarId() }]
  registrarAlteracao(
    'Profissionais',
    `Profissional ${item.nome}`,
    '(sem registro)',
    '(adicionado)',
  )
  notificar()
}

export function removerProfissional(id: string) {
  const estado = estadoAtivo()
  const item = estado.profissionais.find((p) => p.id === id)
  if (!item) return
  estado.profissionais = estado.profissionais.filter((p) => p.id !== id)
  registrarAlteracao('Profissionais', `Profissional ${item.nome}`, '(registrado)', '(removido)')
  notificar()
}

export function iniciarSessao(patientId: string, ticketId: string) {
  const mesmoTicket = sessaoTicketId === ticketId
  sessaoTicketId = ticketId
  if (usuarioAtivoId !== patientId) {
    usuarioAtivoId = patientId
    estadoDoUsuario(patientId)
  }
  if (!mesmoTicket) alteracoesSessao = []
  notificar()
}

export function finalizarSessao(
  observacoes = '',
  tipo = 'Atendimento online',
  laudo?: LaudoPsicologico,
): ResumoAtendimento | null {
  const estado = estadoAtivo()
  const profissional = getProfissionalAtual()
  const resumo: ResumoAtendimento = {
    id: gerarId(),
    tipo,
    data: formatarDataHoje(),
    observacoes,
    alteracoes: [...alteracoesSessao],
    profissional: `${profissional.nome} · ${profissional.especialidade}`,
    papel: profissional.papel,
    criadoEm: Date.now(),
    ...(laudo ? { laudo } : {}),
  }
  estado.resumos = [...estado.resumos, resumo]
  alteracoesSessao = []
  sessaoTicketId = null
  notificar()
  return resumo
}

export function getAlteracoesSessao() {
  return alteracoesSessao
}

export function getAbasAlteradas() {
  return Array.from(new Set(alteracoesSessao.map((a) => a.aba)))
}

export function getResumos() {
  return estadoAtivo().resumos
}

export function subscribe(listener: () => void) {
  ouvintes.add(listener)
  return () => {
    ouvintes.delete(listener)
  }
}

export function getSnapshot() {
  return snapshot
}

export function useProntuario() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

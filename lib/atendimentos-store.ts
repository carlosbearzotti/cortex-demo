import type { Ticket, TicketStatus, TicketType } from "@/components/atendimentos/ticket-card";

const NOMES = [
  "João da Silva",
  "Maria Souza",
  "Carlos Pereira",
  "Ana Lima",
  "Pedro Costa",
  "Daniel Santos",
  "Lucas Martins",
  "Juliana Alves",
];

const TIPOS: TicketType[] = [
  "ROUTINE_CALL",
  "UNUSUAL_MEASUREMENT",
  "WELCOME",
  "ABSENCE_OF_REPORT",
  "APPOINTMENT_REQUEST",
  "ONLINE_CARE",
];

const STATUS: TicketStatus[] = ["TODO", "IN_PROGRESS", "FINISHED", "CANCELLED"];

const DATA_BASE = new Date("2026-08-14T12:00:00.000Z");

function agendarAtras(dias: number, horas: number) {
  const d = new Date(DATA_BASE.getTime());
  d.setDate(d.getDate() - dias);
  d.setHours(d.getHours() - horas);
  return d.toISOString();
}

function gerarTickets(): Ticket[] {
  const ticketAgendamento: Ticket = {
    id: "ticket-agendamento",
    patientId: "paciente-agendamento",
    patient: "Maria Oliveira Santos",
    type: "APPOINTMENT_REQUEST",
    status: "TODO",
    createdAt: agendarAtras(1, 2),
    updatedAt: agendarAtras(1, 1),
  };

  const demais = Array.from({ length: 9 }, (_, i) => {
    const agora = agendarAtras((i + 1) % 5, i);
    return {
      id: `ticket-${i + 1}`,
      patientId: `paciente-${i + 1}`,
      patient: NOMES[(i + 1) % NOMES.length],
      type: TIPOS[(i + 1) % TIPOS.length],
      status: STATUS[(i + 1) % STATUS.length],
      createdAt: agora,
      updatedAt: agendarAtras(((i + 1) % 3) + 1, i + 1),
    };
  });

  const ticketFernanda: Ticket = {
    id: "ticket-fernanda-2",
    patientId: "paciente-5",
    patient: "Daniel Santos",
    type: "ONLINE_CARE",
    status: "TODO",
    createdAt: agendarAtras(1, 3),
    updatedAt: agendarAtras(1, 2),
  };

  return [ticketAgendamento, ...demais, ticketFernanda];
}

let tickets: Ticket[] = gerarTickets();
let ticketAtualId = "ticket-agendamento";
const ticketsAutorizados = new Set<string>();
const ouvintes = new Set<() => void>();

function notificar() {
  ouvintes.forEach((fn) => fn());
}

export function getTickets() {
  return tickets;
}

export function getTicket(id: string) {
  return tickets.find((t) => t.id === id);
}

export function getTicketAtual() {
  return ticketAtualId;
}

export function setTicketAtual(id: string) {
  ticketAtualId = id;
}

export function autorizarTicket(id: string) {
  ticketsAutorizados.add(id);
}

export function isTicketAutorizado(id: string) {
  return ticketsAutorizados.has(id);
}

export function setTicketStatus(id: string, status: TicketStatus) {
  tickets = tickets.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));
  notificar();
}

export function addTicket(ticket: Ticket) {
  tickets = [ticket, ...tickets];
  notificar();
}

export function subscribe(listener: () => void) {
  ouvintes.add(listener);
  return () => {
    ouvintes.delete(listener);
  };
}

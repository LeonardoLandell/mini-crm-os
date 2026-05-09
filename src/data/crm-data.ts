import type { Deal, PipelineColumn } from "@/types/crm";

export const pipelineColumns: PipelineColumn[] = [
  {
    key: "lead",
    title: "Lead",
    color: "#64748b",
  },

  {
    key: "qualified",
    title: "Qualificado",
    color: "#3b82f6",
  },

  {
    key: "proposal",
    title: "Proposta",
    color: "#8b5cf6",
  },

  {
    key: "negotiation",
    title: "Negociação",
    color: "#f59e0b",
  },

  {
    key: "closed",
    title: "Fechado",
    color: "#22c55e",
  },
];

export const initialDeals: Deal[] = [
  {
    id: "1",
    company: "Atlas Finance",
    contact: "Marina Costa",
    title: "Dashboard Executivo",
    value: 48000,
    stage: "lead",
    probability: 25,
    priority: "high",
    owner: "Leonardo",
    lastActivity: "Hoje",
    nextStep: "Enviar proposta",
    notes: "Cliente quer centralizar analytics.",
  },

  {
    id: "2",
    company: "Nova Health",
    contact: "Rafael Lima",
    title: "CRM Comercial",
    value: 72000,
    stage: "qualified",
    probability: 45,
    priority: "high",
    owner: "Leonardo",
    lastActivity: "Ontem",
    nextStep: "Call com diretoria",
    notes: "Equipe comercial em expansão.",
  },

  {
    id: "3",
    company: "Studio Prime",
    contact: "Camila Rocha",
    title: "Sistema de Agendamento",
    value: 18000,
    stage: "proposal",
    probability: 60,
    priority: "medium",
    owner: "Leonardo",
    lastActivity: "2 dias",
    nextStep: "Revisar escopo",
    notes: "Fluxo premium de reservas.",
  },

  {
    id: "4",
    company: "Boreal Tech",
    contact: "Henrique Alves",
    title: "Portal Enterprise",
    value: 96000,
    stage: "negotiation",
    probability: 78,
    priority: "high",
    owner: "Leonardo",
    lastActivity: "Hoje",
    nextStep: "Enviar cronograma",
    notes: "Projeto enterprise completo.",
  },
];

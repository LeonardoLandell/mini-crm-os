"use client";

import { create } from "zustand";

import { persist } from "zustand/middleware";

export type ClientStatus = "active" | "negotiation" | "onboarding" | "risk";

export type DealStage = "lead" | "proposal" | "negotiation" | "won" | "lost";

export type Client = {
  id: string;

  name: string;

  segment: string;

  revenue: number;

  status: ClientStatus;

  owner: string;

  health: number;
};

export type Deal = {
  id: string;

  title: string;

  clientId: string;

  stage: DealStage;

  value: number;

  probability: number;
};

export type Activity = {
  id: string;

  title: string;

  description: string;

  time: string;
};

type CrmStore = {
  clients: Client[];

  deals: Deal[];

  activities: Activity[];

  addClient: (client: Omit<Client, "id">) => void;

  updateClientStatus: (clientId: string, status: ClientStatus) => void;

  moveDeal: (dealId: string, stage: DealStage) => void;

  totalRevenue: () => number;

  totalPipeline: () => number;

  activeDeals: () => number;

  conversionRate: () => number;

  forecastRevenue: () => number;

  riskClients: () => number;
};

const initialClients: Client[] = [
  {
    id: "c1",

    name: "Acme Inc.",

    segment: "Enterprise",

    revenue: 420000,

    status: "active",

    owner: "Leonardo",

    health: 92,
  },

  {
    id: "c2",

    name: "Nova Labs",

    segment: "Startup",

    revenue: 180000,

    status: "risk",

    owner: "Marina",

    health: 58,
  },

  {
    id: "c3",

    name: "Vertex SaaS",

    segment: "SaaS",

    revenue: 760000,

    status: "onboarding",

    owner: "Alex",

    health: 84,
  },
];

const initialDeals: Deal[] = [
  {
    id: "d1",

    title: "Enterprise Expansion",

    clientId: "c1",

    stage: "negotiation",

    value: 1200000,

    probability: 72,
  },

  {
    id: "d2",

    title: "SaaS Renewal",

    clientId: "c3",

    stage: "proposal",

    value: 640000,

    probability: 61,
  },

  {
    id: "d3",

    title: "Automation Hub",

    clientId: "c2",

    stage: "lead",

    value: 320000,

    probability: 38,
  },
];

const initialActivities: Activity[] = [
  {
    id: "a1",

    title: "Deal moved to negotiation",

    description: "Enterprise Expansion advanced in the pipeline.",

    time: "2m ago",
  },

  {
    id: "a2",

    title: "Risk account detected",

    description: "Nova Labs health score dropped below safe range.",

    time: "18m ago",
  },

  {
    id: "a3",

    title: "Forecast updated",

    description: "Pipeline confidence recalculated from active deals.",

    time: "1h ago",
  },
];

export const useCrmStore = create<CrmStore>()(
  persist(
    (set, get) => ({
      clients: initialClients,

      deals: initialDeals,

      activities: initialActivities,

      addClient: (client) =>
        set((state) => {
          const newClientId = crypto.randomUUID();

          const generatedDeal: Deal = {
            id: crypto.randomUUID(),

            title: `${client.name} Opportunity`,

            clientId: newClientId,

            stage: "lead",

            value: client.revenue,

            probability: 40,
          };

          return {
            clients: [
              {
                id: newClientId,

                ...client,

                revenue: Number(client.revenue) || 0,
              },

              ...state.clients,
            ],

            deals: [generatedDeal, ...state.deals],

            activities: [
              {
                id: crypto.randomUUID(),

                title: "New client added",

                description: `${client.name} entered CRM pipeline.`,

                time: "now",
              },

              ...state.activities,
            ],
          };
        }),

      updateClientStatus: (clientId, status) =>
        set((state) => ({
          clients: state.clients.map((client) =>
            client.id === clientId
              ? {
                  ...client,
                  status,
                }
              : client,
          ),

          activities: [
            {
              id: crypto.randomUUID(),

              title: "Client status updated",

              description: `Status changed to ${status}.`,

              time: "now",
            },

            ...state.activities,
          ],
        })),

      moveDeal: (dealId, stage) =>
        set((state) => ({
          deals: state.deals.map((deal) =>
            deal.id === dealId
              ? {
                  ...deal,
                  stage,
                }
              : deal,
          ),
        })),

      totalRevenue: () =>
        get().clients.reduce((sum, client) => sum + client.revenue, 0),

      totalPipeline: () =>
        get().deals.reduce((sum, deal) => sum + deal.value, 0),

      activeDeals: () =>
        get().deals.filter(
          (deal) => deal.stage !== "won" && deal.stage !== "lost",
        ).length,

      conversionRate: () => {
        const deals = get().deals;

        const won = deals.filter((deal) => deal.stage === "won").length;

        if (deals.length === 0) return 0;

        return Math.round((won / deals.length) * 100);
      },

      forecastRevenue: () =>
        Math.round(
          get().deals.reduce(
            (sum, deal) => sum + deal.value * (deal.probability / 100),
            0,
          ),
        ),

      riskClients: () =>
        get().clients.filter((client) => client.status === "risk").length,
    }),

    {
      name: "crm-storage",
    },
  ),
);

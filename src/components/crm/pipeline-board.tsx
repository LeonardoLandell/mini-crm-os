"use client";

import { useMemo } from "react";

import { Box, Typography, Avatar } from "@mui/material";

import { BriefcaseBusiness, CircleDollarSign, TrendingUp } from "lucide-react";

import { useCrmStore, type DealStage } from "@/store/crm-store";

import styles from "./pipeline-board.module.css";

const columns: {
  title: string;

  key: DealStage;
}[] = [
  {
    title: "Lead",

    key: "lead",
  },

  {
    title: "Proposal",

    key: "proposal",
  },

  {
    title: "Negotiation",

    key: "negotiation",
  },

  {
    title: "Won",

    key: "won",
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",

  currency: "USD",

  maximumFractionDigits: 0,
});

export function PipelineBoard() {
  const deals = useCrmStore((state) => state.deals);

  const moveDeal = useCrmStore((state) => state.moveDeal);

  const groupedDeals = useMemo(() => {
    return columns.map((column) => ({
      ...column,

      deals: deals.filter((deal) => deal.stage === column.key),
    }));
  }, [deals]);

  function nextStage(current: DealStage): DealStage {
    switch (current) {
      case "lead":
        return "proposal";

      case "proposal":
        return "negotiation";

      case "negotiation":
        return "won";

      default:
        return current;
    }
  }

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.header}>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Pipeline Comercial
          </Typography>

          <Typography className={styles.subtitle}>
            Real-time sales pipeline synced with CRM and forecast engine.
          </Typography>
        </Box>

        <Box className={styles.headerStats}>
          <Box className={styles.stat}>
            <CircleDollarSign size={16} />

            {currency.format(deals.reduce((sum, deal) => sum + deal.value, 0))}
          </Box>

          <Box className={styles.stat}>
            <TrendingUp size={16} />
            {deals.length} Deals
          </Box>
        </Box>
      </Box>

      <Box className={styles.grid}>
        {groupedDeals.map((column) => (
          <Box key={column.key} className={styles.column}>
            <Box className={styles.columnHeader}>
              <Typography
                sx={{
                  fontWeight: 700,
                }}
              >
                {column.title}
              </Typography>

              <span>{column.deals.length}</span>
            </Box>

            <Box className={styles.cards}>
              {column.deals.map((deal) => (
                <Box key={deal.id} className={styles.card}>
                  <Box className={styles.cardTop}>
                    <Avatar
                      sx={{
                        width: 38,

                        height: 38,

                        background: "linear-gradient(135deg,#8b5cf6,#2563eb)",

                        fontSize: 13,

                        fontWeight: 700,
                      }}
                    >
                      <BriefcaseBusiness size={16} />
                    </Avatar>

                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                        }}
                      >
                        {deal.title}
                      </Typography>

                      <Typography className={styles.cardSubtitle}>
                        Probability {deal.probability}%
                      </Typography>
                    </Box>
                  </Box>

                  <Typography className={styles.value}>
                    {currency.format(deal.value)}
                  </Typography>

                  <button
                    type="button"
                    className={styles.action}
                    onClick={() => moveDeal(deal.id, nextStage(deal.stage))}
                  >
                    Advance Stage
                  </button>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

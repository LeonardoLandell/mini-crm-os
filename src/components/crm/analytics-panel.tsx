"use client";

import { Box, Typography } from "@mui/material";

import { Brain, TrendingUp, ShieldAlert, Activity } from "lucide-react";

import styles from "./analytics-panel.module.css";

const analytics = [
  {
    id: 1,

    title: "Forecast Accuracy",

    value: "94%",

    description: "AI prediction confidence level.",

    icon: Brain,
  },

  {
    id: 2,

    title: "Growth Rate",

    value: "+18.2%",

    description: "Pipeline growth in the last 30 days.",

    icon: TrendingUp,
  },

  {
    id: 3,

    title: "Risk Detection",

    value: "3 Accounts",

    description: "Clients requiring immediate attention.",

    icon: ShieldAlert,
  },

  {
    id: 4,

    title: "Live Activity",

    value: "128",

    description: "Events processed in real-time.",

    icon: Activity,
  },
];

export function AnalyticsPanel() {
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
            Analytics Engine
          </Typography>

          <Typography className={styles.subtitle}>
            Predictive insights and operational intelligence.
          </Typography>
        </Box>
      </Box>

      <Box className={styles.grid}>
        {analytics.map((item) => {
          const Icon = item.icon;

          return (
            <Box key={item.id} className={styles.card}>
              <Box className={styles.top}>
                <Box className={styles.icon}>
                  <Icon size={18} />
                </Box>

                <Typography className={styles.value}>{item.value}</Typography>
              </Box>

              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                {item.title}
              </Typography>

              <Typography className={styles.description}>
                {item.description}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

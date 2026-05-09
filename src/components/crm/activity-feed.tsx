"use client";

import { Avatar, Box, Typography } from "@mui/material";

import { ArrowUpRight, Brain, CircleAlert, Sparkles } from "lucide-react";

import styles from "./activity-feed.module.css";

const activities = [
  {
    id: 1,

    title: "Revenue forecast updated",

    description:
      "AI generated a new growth projection for enterprise pipeline.",

    time: "2m ago",

    icon: Brain,

    user: "AI",
  },

  {
    id: 2,

    title: "New client added",

    description:
      "Vertex Labs entered the onboarding flow with synced pipeline.",

    time: "12m ago",

    icon: Sparkles,

    user: "LL",
  },

  {
    id: 3,

    title: "Risk account detected",

    description: "Nova Labs health score dropped below operational threshold.",

    time: "28m ago",

    icon: CircleAlert,

    user: "SYS",
  },
];

export function ActivityFeed() {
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
            Activity Feed
          </Typography>

          <Typography className={styles.subtitle}>
            Real-time CRM operational events.
          </Typography>
        </Box>
      </Box>

      <Box className={styles.list}>
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <Box key={activity.id} className={styles.item}>
              <Box className={styles.left}>
                <Avatar
                  sx={{
                    width: 42,

                    height: 42,

                    background: "linear-gradient(135deg,#8b5cf6,#2563eb)",

                    fontSize: 13,

                    fontWeight: 700,
                  }}
                >
                  {activity.user}
                </Avatar>

                <Box className={styles.content}>
                  <Box className={styles.top}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                      }}
                    >
                      {activity.title}
                    </Typography>

                    <span>{activity.time}</span>
                  </Box>

                  <Typography className={styles.description}>
                    {activity.description}
                  </Typography>
                </Box>
              </Box>

              <Box className={styles.icon}>
                <Icon size={18} />
              </Box>
            </Box>
          );
        })}
      </Box>

      <button type="button" className={styles.button}>
        <ArrowUpRight size={16} />
        Open activity center
      </button>
    </Box>
  );
}

"use client";

import { Avatar, Box, Typography } from "@mui/material";

import styles from "./activity-feed.module.css";

const activities = [
  {
    id: 1,
    user: "L",
    title: "Lead moved to negotiation",
    description: "Acme Inc. advanced to the negotiation stage.",
    time: "2m ago",
  },

  {
    id: 2,
    user: "M",
    title: "New client created",
    description: "Vertex Labs was added to the CRM.",
    time: "18m ago",
  },

  {
    id: 3,
    user: "A",
    title: "Pipeline updated",
    description: "Revenue forecast increased by 12%.",
    time: "1h ago",
  },
];

export function ActivityCenter() {
  return (
    <section className={styles.wrapper}>
      <Box className={styles.header}>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Activity Center
          </Typography>

          <Typography variant="body2" className={styles.subtitle}>
            Latest workspace updates and CRM activity.
          </Typography>
        </Box>
      </Box>

      <Box className={styles.list}>
        {activities.map((activity) => (
          <Box key={activity.id} className={styles.item}>
            <Avatar
              sx={{
                width: 44,
                height: 44,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {activity.user}
            </Avatar>

            <Box className={styles.content}>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {activity.title}
              </Typography>

              <Typography variant="body2" className={styles.description}>
                {activity.description}
              </Typography>
            </Box>

            <Typography variant="caption" className={styles.time}>
              {activity.time}
            </Typography>
          </Box>
        ))}
      </Box>
    </section>
  );
}

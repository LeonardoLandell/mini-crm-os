"use client";

import styles from "./deal-card.module.css";

import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";

import type { Deal } from "@/types/crm";
import { formatCurrency } from "@/utils/format";

type Props = {
  deal: Deal;
  onClick: () => void;
};

export function DealCard({ deal, onClick }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: deal.id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18 }}
    >
      <Card className={styles.card} onClick={onClick}>
        <CardContent>
          <Box className={styles.top}>
            <Typography className={styles.company}>{deal.company}</Typography>

            <Chip
              size="small"
              label={deal.priority}
              color={
                deal.priority === "high"
                  ? "error"
                  : deal.priority === "medium"
                    ? "warning"
                    : "default"
              }
              sx={{
                fontWeight: 700,
                textTransform: "capitalize",
              }}
            />
          </Box>

          <Typography className={styles.title}>{deal.title}</Typography>

          <Typography className={styles.value}>
            {formatCurrency(deal.value)}
          </Typography>

          <Box className={styles.footer}>
            <Typography className={styles.info}>{deal.contact}</Typography>

            <Typography className={styles.info}>{deal.probability}%</Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}

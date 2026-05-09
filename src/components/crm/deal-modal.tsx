"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  Tabs,
  Tab,
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import styles from "./deal-modal.module.css";

type Props = {
  open: boolean;

  onClose: () => void;
};

export function DealModal({ open, onClose }: Props) {
  const [tab, setTab] = useState(0);

  const [form, setForm] = useState({
    title: "Enterprise Expansion",

    company: "Acme Inc.",

    value: "1200000",

    owner: "Leonardo",

    notes:
      "Strategic enterprise expansion focused on multi-region scaling and automation.",
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            background: "linear-gradient(180deg,#0f172a,#0b1020)",

            border: "1px solid rgba(255,255,255,0.06)",

            borderRadius: "28px",

            color: "white",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          p: 4,
        }}
      >
        <Box className={styles.header}>
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
              }}
            >
              Deal Workspace
            </Typography>

            <Typography className={styles.subtitle}>
              Manage pipeline, forecast and strategic deal operations.
            </Typography>
          </Box>
        </Box>

        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            mb: 3,

            "& .MuiTabs-indicator": {
              background: "#8b5cf6",
            },
          }}
        >
          <Tab
            label="Details"
            sx={{
              color: "rgba(255,255,255,0.7)",
            }}
          />

          <Tab
            label="Forecast"
            sx={{
              color: "rgba(255,255,255,0.7)",
            }}
          />

          <Tab
            label="Activity"
            sx={{
              color: "rgba(255,255,255,0.7)",
            }}
          />
        </Tabs>

        {tab === 0 && (
          <Box
            sx={{
              display: "flex",

              flexDirection: "column",

              gap: 2.5,
            }}
          >
            <TextField
              label="Deal title"
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,

                  title: e.target.value,
                })
              }
              fullWidth
            />

            <TextField
              label="Company"
              value={form.company}
              onChange={(e) =>
                setForm({
                  ...form,

                  company: e.target.value,
                })
              }
              fullWidth
            />

            <TextField
              label="Value"
              type="number"
              value={form.value}
              onChange={(e) =>
                setForm({
                  ...form,

                  value: e.target.value,
                })
              }
              fullWidth
            />

            <TextField
              label="Owner"
              value={form.owner}
              onChange={(e) =>
                setForm({
                  ...form,

                  owner: e.target.value,
                })
              }
              fullWidth
            />

            <TextField
              label="Notes"
              multiline
              rows={4}
              value={form.notes}
              onChange={(e) =>
                setForm({
                  ...form,

                  notes: e.target.value,
                })
              }
              fullWidth
            />
          </Box>
        )}

        {tab === 1 && (
          <Box className={styles.forecast}>
            <Box className={styles.forecastCard}>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Revenue Forecast
              </Typography>

              <strong>$1,920,000</strong>

              <span>AI projected pipeline growth</span>
            </Box>

            <Box className={styles.forecastCard}>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Probability
              </Typography>

              <strong>72%</strong>

              <span>Deal closing confidence</span>
            </Box>
          </Box>
        )}

        {tab === 2 && (
          <Box className={styles.activity}>
            <Box className={styles.activityItem}>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Proposal updated
              </Typography>

              <span>14m ago</span>
            </Box>

            <Box className={styles.activityItem}>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Forecast recalculated
              </Typography>

              <span>1h ago</span>
            </Box>
          </Box>
        )}

        <Box
          sx={{
            display: "flex",

            justifyContent: "flex-end",

            gap: 2,

            mt: 4,
          }}
        >
          <Button
            onClick={onClose}
            sx={{
              color: "rgba(255,255,255,0.7)",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(135deg,#8b5cf6,#2563eb)",

              borderRadius: "12px",

              textTransform: "none",

              fontWeight: 700,

              px: 3,
            }}
          >
            Save Changes
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

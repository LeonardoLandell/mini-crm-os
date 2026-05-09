"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  TextField,
  Typography,
  Button,
  Box,
  MenuItem,
} from "@mui/material";

import { useCrmStore } from "@/store/crm-store";

type Props = {
  open: boolean;

  onClose: () => void;
};

const stages = ["lead", "proposal", "negotiation"];

export function CreateDealModal({ open, onClose }: Props) {
  const clients = useCrmStore((state) => state.clients);

  const deals = useCrmStore((state) => state.deals);

  const [title, setTitle] = useState("");

  const [clientId, setClientId] = useState("");

  const [value, setValue] = useState("");

  const [stage, setStage] = useState("lead");

  function handleCreateDeal() {
    if (!title || !clientId || !value) {
      return;
    }

    deals.unshift({
      id: crypto.randomUUID(),

      title,

      clientId,

      value: Number(value) || 0,

      stage: stage as "lead" | "proposal" | "negotiation",

      probability: 40,
    });

    setTitle("");

    setClientId("");

    setValue("");

    setStage("lead");

    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: "28px",

            background: "#070B17",

            color: "white",

            border: "1px solid rgba(255,255,255,0.06)",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          p: 4,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,

            mb: 3,
          }}
        >
          Novo Lead
        </Typography>

        <Box
          sx={{
            display: "flex",

            flexDirection: "column",

            gap: 2.5,
          }}
        >
          <TextField
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Cliente"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            fullWidth
          >
            {clients.map((client) => (
              <MenuItem key={client.id} value={client.id}>
                {client.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Valor"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Stage"
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            fullWidth
          >
            {stages.map((stageItem) => (
              <MenuItem key={stageItem} value={stageItem}>
                {stageItem}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            onClick={handleCreateDeal}
            sx={{
              height: 52,

              borderRadius: "14px",

              textTransform: "none",

              fontWeight: 700,

              background: "linear-gradient(135deg,#8b5cf6,#2563eb)",

              "&:hover": {
                background: "linear-gradient(135deg,#7c3aed,#1d4ed8)",
              },
            }}
          >
            Criar Lead
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

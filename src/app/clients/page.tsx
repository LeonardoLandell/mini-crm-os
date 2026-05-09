"use client";

import { useMemo, useState } from "react";

import { Plus, Search, Building2, ShieldAlert, Sparkles } from "lucide-react";

import { Dialog, DialogContent, TextField } from "@mui/material";

import { useCrmStore, type ClientStatus } from "@/store/crm-store";

import styles from "../clients/clientes.module.css";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ClientsPage() {
  const clients = useCrmStore((state) => state.clients);

  const addClient = useCrmStore((state) => state.addClient);

  const updateClientStatus = useCrmStore((state) => state.updateClientStatus);

  const [query, setQuery] = useState("");

  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");

  const [segment, setSegment] = useState("");

  const [owner, setOwner] = useState("");

  const [revenue, setRevenue] = useState("");

  const filteredClients = useMemo(() => {
    return clients.filter((client) =>
      [client.name, client.segment, client.owner]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  }, [clients, query]);

  function handleAddClient() {
    if (!name.trim() || !segment.trim() || !owner.trim()) {
      return;
    }

    const parsedRevenue = Number(revenue.replace(/,/g, "")) || 0;

    addClient({
      name: name.trim(),

      segment: segment.trim(),

      owner: owner.trim(),

      revenue: parsedRevenue,

      status: "active",

      health: 84,
    });

    setOpen(false);

    setName("");
    setSegment("");
    setOwner("");
    setRevenue("");
  }

  function getStatusColor(status: ClientStatus) {
    switch (status) {
      case "active":
        return styles.active;

      case "risk":
        return styles.risk;

      case "onboarding":
        return styles.onboarding;

      case "negotiation":
        return styles.negotiation;

      default:
        return "";
    }
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.hero}>
        <div>
          <span className={styles.badge}>Customer Intelligence</span>

          <h1>Clients Workspace</h1>

          <p>
            Manage accounts, monitor health score and track strategic revenue
            opportunities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className={styles.addButton}
        >
          <Plus size={18} />
          Add client
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.search}>
          <Search size={16} />

          <input
            placeholder="Search clients..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className={styles.stats}>
          <div>
            <Sparkles size={16} />
            {clients.length} Accounts
          </div>

          <div>
            <ShieldAlert size={16} />
            {clients.filter((client) => client.status === "risk").length} Risk
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {filteredClients.map((client) => (
          <div key={client.id} className={styles.card}>
            <div className={styles.top}>
              <div>
                <h3>{client.name}</h3>

                <p>{client.segment}</p>
              </div>

              <div
                className={`${styles.status} ${getStatusColor(client.status)}`}
              >
                {client.status}
              </div>
            </div>

            <div className={styles.revenue}>
              {currency.format(Number(client.revenue) || 0)}
            </div>

            <div className={styles.owner}>
              <Building2 size={15} />
              Owner: {client.owner}
            </div>

            <div className={styles.health}>
              <div className={styles.healthTop}>
                <span>Health score</span>

                <strong>{client.health}%</strong>
              </div>

              <div className={styles.progress}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${client.health}%`,
                  }}
                />
              </div>
            </div>

            <div className={styles.actions}>
              <button onClick={() => updateClientStatus(client.id, "active")}>
                Active
              </button>

              <button onClick={() => updateClientStatus(client.id, "risk")}>
                Risk
              </button>

              <button
                onClick={() => updateClientStatus(client.id, "onboarding")}
              >
                Onboarding
              </button>
            </div>
          </div>
        ))}
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogContent
          sx={{
            background: "#070B17",
            color: "white",
            padding: "28px",
            borderRadius: "24px",
          }}
        >
          <div className={styles.modalHeader}>
            <h2>Add new client</h2>

            <p>Create a new CRM account.</p>
          </div>

          <div className={styles.form}>
            <TextField
              label="Client name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Segment"
              value={segment}
              onChange={(e) => setSegment(e.target.value)}
              fullWidth
            />

            <TextField
              label="Owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              fullWidth
            />

            <TextField
              label="Revenue"
              placeholder="1200000"
              type="text"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              fullWidth
            />
          </div>

          <button className={styles.submitButton} onClick={handleAddClient}>
            Create client
          </button>
        </DialogContent>
      </Dialog>
    </section>
  );
}

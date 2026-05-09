"use client";

import { useEffect, useState } from "react";

import { Box, Typography } from "@mui/material";

import {
  Activity,
  ArrowUpRight,
  DollarSign,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import { useI18n } from "@/i18n/i18n-provider";

import { useCrmStore } from "@/store/crm-store";

import styles from "./crm-dashboard.module.css";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function CrmDashboard() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "pipeline" | "activity"
  >("overview");

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const { t } = useI18n();

  const totalRevenue = useCrmStore((state) => state.totalRevenue());

  const totalPipeline = useCrmStore((state) => state.totalPipeline());

  const activeDeals = useCrmStore((state) => state.activeDeals());

  const conversionRate = useCrmStore((state) => state.conversionRate());

  const deals = useCrmStore((state) => state.deals);

  const activities = useCrmStore((state) => state.activities);

  if (!hydrated) {
    return null;
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.hero}>
        <div>
          <span className={styles.badge}>{t.dashboard.badge}</span>

          <h1>{t.dashboard.title}</h1>

          <p>{t.dashboard.description}</p>
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={activeTab === "overview" ? styles.activeTab : ""}
        >
          {t.dashboard.overview}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("pipeline")}
          className={activeTab === "pipeline" ? styles.activeTab : ""}
        >
          {t.dashboard.pipeline}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("activity")}
          className={activeTab === "activity" ? styles.activeTab : ""}
        >
          {t.dashboard.activity}
        </button>
      </div>

      {activeTab === "overview" && (
        <div className={styles.grid}>
          <Box className={styles.card}>
            <div className={styles.cardTop}>
              <Typography className={styles.label}>Total Revenue</Typography>

              <div className={styles.icon}>
                <DollarSign size={18} />
              </div>
            </div>

            <strong>{currency.format(totalRevenue)}</strong>

            <small>Synced client revenue</small>
          </Box>

          <Box className={styles.card}>
            <div className={styles.cardTop}>
              <Typography className={styles.label}>
                {t.kpi.pipelineTotal}
              </Typography>

              <div className={styles.icon}>
                <Target size={18} />
              </div>
            </div>

            <strong>{currency.format(totalPipeline)}</strong>

            <small>Active pipeline value</small>
          </Box>

          <Box className={styles.card}>
            <div className={styles.cardTop}>
              <Typography className={styles.label}>
                {t.kpi.activeDeals}
              </Typography>

              <div className={styles.icon}>
                <Users size={18} />
              </div>
            </div>

            <strong>{activeDeals}</strong>

            <small>Active deals</small>
          </Box>

          <Box className={styles.card}>
            <div className={styles.cardTop}>
              <Typography className={styles.label}>
                {t.kpi.conversionRate}
              </Typography>

              <div className={styles.icon}>
                <TrendingUp size={18} />
              </div>
            </div>

            <strong>{conversionRate}%</strong>

            <small>Pipeline conversion</small>
          </Box>
        </div>
      )}

      {activeTab === "pipeline" && (
        <div className={styles.pipelineGrid}>
          {deals.map((deal) => (
            <div key={deal.id} className={styles.pipelineCard}>
              <div className={styles.pipelineTop}>
                <Target size={18} />

                <h3>{deal.title}</h3>
              </div>

              <span>{deal.stage}</span>

              <strong>{currency.format(deal.value)}</strong>
            </div>
          ))}
        </div>
      )}

      {activeTab === "activity" && (
        <div className={styles.activityFeed}>
          {activities.map((activity) => (
            <div key={activity.id} className={styles.activityItem}>
              <ArrowUpRight size={18} />

              <div>
                <strong>{activity.title}</strong>

                <p>{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

"use client";

import {
  Activity,
  ArrowUpRight,
  Brain,
  ChartSpline,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

import { useState } from "react";

import { messages } from "@/i18n/messages";
import { useLanguage } from "@/i18n/use-language";

import { useForecastStore } from "@/store/foracast-store";
import { useCrmStore } from "@/store/crm-store";

import styles from "./analytics.module.css";

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<"risk" | "live" | "forecast">(
    "risk",
  );

  const language = useLanguage((state) => state.language);

  const t = messages[language].analytics;

  const forecastRevenue = useCrmStore((state) => state.forecastRevenue());

  const riskClients = useCrmStore((state) => state.riskClients());

  const { confidence, closures, growth, bars, loading, generateForecast } =
    useForecastStore();

  return (
    <section className={styles.wrapper}>
      <div className={styles.hero}>
        <div>
          <span className={styles.badge}>{t.hero.badge}</span>

          <h1>{t.hero.title}</h1>

          <p>{t.hero.description}</p>
        </div>

        <button type="button" onClick={generateForecast} disabled={loading}>
          <TrendingUp size={18} />

          {loading ? "Generating..." : t.hero.button}
        </button>
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          onClick={() => setActiveTab("risk")}
          className={activeTab === "risk" ? styles.activeTab : ""}
        >
          {t.tabs.risk}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("live")}
          className={activeTab === "live" ? styles.activeTab : ""}
        >
          {t.tabs.liveProduction}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("forecast")}
          className={activeTab === "forecast" ? styles.activeTab : ""}
        >
          {t.tabs.forecast}
        </button>
      </div>

      {activeTab === "risk" && (
        <div className={styles.contentGrid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <ShieldAlert size={18} />

              <h3>{t.cards.operationalRisks}</h3>
            </div>

            <div className={styles.list}>
              <div className={styles.item}>
                <div>
                  <strong>Risk Accounts</strong>

                  <p>Accounts with churn probability increase.</p>
                </div>

                <span>{riskClients}</span>
              </div>

              <div className={styles.item}>
                <div>
                  <strong>Revenue Exposure</strong>

                  <p>Pipeline volatility detected.</p>
                </div>

                <span>MED</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <Brain size={18} />

              <h3>{t.cards.aiInsights}</h3>
            </div>

            <div className={styles.insights}>
              <div className={styles.insight}>
                <ArrowUpRight size={16} />

                <p>
                  Enterprise segment showing accelerated conversion velocity.
                </p>
              </div>

              <div className={styles.insight}>
                <ArrowUpRight size={16} />

                <p>AI identified potential slowdown in onboarding stage.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "live" && (
        <div className={styles.liveGrid}>
          <div className={styles.kpi}>
            <span>Active Deals</span>

            <strong>42</strong>
          </div>

          <div className={styles.kpi}>
            <span>Team Load</span>

            <strong>78%</strong>
          </div>

          <div className={styles.kpi}>
            <span>Response Time</span>

            <strong>4m</strong>
          </div>

          <div className={styles.kpi}>
            <span>Sales Velocity</span>

            <strong>+12%</strong>
          </div>

          <div className={styles.largeCard}>
            <div className={styles.cardHeader}>
              <Activity size={18} />

              <h3>Live Activity</h3>
            </div>

            <div className={styles.activity}>
              <div>Deal moved to negotiation</div>

              <div>Lead added to enterprise pipeline</div>

              <div>Forecast updated</div>

              <div>Pipeline synced</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "forecast" && (
        <div className={styles.forecastGrid}>
          <div className={styles.kpi}>
            <span>Forecast Revenue</span>

            <strong>${forecastRevenue.toLocaleString("en-US")}</strong>

            <small>+{growth}% projected growth</small>
          </div>

          <div className={styles.kpi}>
            <span>Expected Closures</span>

            <strong>{closures}</strong>

            <small>Next 30 days</small>
          </div>

          <div className={styles.largeCard}>
            <div className={styles.cardHeader}>
              <ChartSpline size={18} />

              <h3>Forecast Engine</h3>
            </div>

            <div className={styles.forecastEngine}>
              <div className={styles.confidence}>
                <div>
                  <span>Forecast Confidence</span>

                  <strong>{confidence}%</strong>
                </div>

                <div className={styles.progress}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${confidence}%`,
                    }}
                  />
                </div>
              </div>

              <div className={styles.chart}>
                {bars.map((bar, index) => (
                  <div
                    key={index}
                    className={styles.chartBar}
                    style={{
                      height: `${bar}%`,
                    }}
                  />
                ))}
              </div>

              <div className={styles.timeline}>
                <span>Q1</span>
                <span>Q2</span>
                <span>Q3</span>
                <span>Q4</span>
              </div>

              <div className={styles.aiPrediction}>
                <p>
                  AI predicts accelerated enterprise conversion velocity over
                  the next 45 days based on current pipeline behavior.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

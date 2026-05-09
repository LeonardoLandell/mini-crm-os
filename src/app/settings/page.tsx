"use client";

import { useEffect, useState } from "react";

import {
  Bell,
  Brain,
  Globe,
  Lock,
  Moon,
  Shield,
  Sparkles,
  Sun,
} from "lucide-react";

import { useWorkspaceStore } from "@/store/workspace-store";

import { useForecastStore } from "@/store/foracast-store";

import { useCrmStore } from "@/store/crm-store";

import styles from "./settings.module.css";

export default function SettingsPage() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const darkMode = useWorkspaceStore((state) => state.darkMode);

  const notifications = useWorkspaceStore((state) => state.notifications);

  const aiSuggestions = useWorkspaceStore((state) => state.aiSuggestions);

  const autoForecast = useWorkspaceStore((state) => state.autoForecast);

  const publicSharing = useWorkspaceStore((state) => state.publicSharing);

  const language = useWorkspaceStore((state) => state.language);

  const setDarkMode = useWorkspaceStore((state) => state.setDarkMode);

  const setNotifications = useWorkspaceStore((state) => state.setNotifications);

  const setAiSuggestions = useWorkspaceStore((state) => state.setAiSuggestions);

  const setAutoForecast = useWorkspaceStore((state) => state.setAutoForecast);

  const setPublicSharing = useWorkspaceStore((state) => state.setPublicSharing);

  const setLanguage = useWorkspaceStore((state) => state.setLanguage);

  const generateForecast = useForecastStore((state) => state.generateForecast);

  const activities = useCrmStore((state) => state.activities);

  useEffect(() => {
    const body = document.body;

    if (darkMode) {
      body.classList.add("dark-mode");
    } else {
      body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  useEffect(() => {
    if (autoForecast && hydrated) {
      const interval = setInterval(() => {
        generateForecast();
      }, 8000);

      return () => clearInterval(interval);
    }
  }, [autoForecast, hydrated, generateForecast]);

  function Toggle({
    active,
    onClick,
  }: {
    active: boolean;

    onClick: () => void;
  }) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${styles.toggle} ${active ? styles.toggleActive : ""}`}
      >
        <div className={styles.knob} />
      </button>
    );
  }

  if (!hydrated) {
    return null;
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.hero}>
        <div>
          <span className={styles.badge}>Workspace Preferences</span>

          <h1>Settings & Controls</h1>

          <p>
            Configure your CRM workspace, AI automations, security preferences
            and operational experience.
          </p>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              {darkMode ? <Moon size={18} /> : <Sun size={18} />}
            </div>

            <div>
              <h3>Appearance</h3>

              <p>Control workspace visual theme.</p>
            </div>
          </div>

          <div className={styles.row}>
            <div>
              <strong>Dark mode</strong>

              <span>Enable premium dark interface</span>
            </div>

            <Toggle active={darkMode} onClick={() => setDarkMode(!darkMode)} />
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              <Bell size={18} />
            </div>

            <div>
              <h3>Notifications</h3>

              <p>Manage alerts and CRM events.</p>
            </div>
          </div>

          <div className={styles.row}>
            <div>
              <strong>Push alerts</strong>

              <span>Receive activity notifications</span>
            </div>

            <Toggle
              active={notifications}
              onClick={() => setNotifications(!notifications)}
            />
          </div>

          <div className={styles.liveInfo}>
            {notifications
              ? `${activities.length} live activities synced`
              : "Notifications disabled"}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              <Brain size={18} />
            </div>

            <div>
              <h3>AI Automation</h3>

              <p>Configure forecast intelligence.</p>
            </div>
          </div>

          <div className={styles.column}>
            <div className={styles.row}>
              <div>
                <strong>AI suggestions</strong>

                <span>Enable predictive recommendations</span>
              </div>

              <Toggle
                active={aiSuggestions}
                onClick={() => setAiSuggestions(!aiSuggestions)}
              />
            </div>

            <div className={styles.row}>
              <div>
                <strong>Auto forecast</strong>

                <span>Generate live revenue forecast</span>
              </div>

              <Toggle
                active={autoForecast}
                onClick={() => setAutoForecast(!autoForecast)}
              />
            </div>

            <div className={styles.liveInfo}>
              {autoForecast
                ? "Forecast engine running in real-time"
                : "Forecast engine paused"}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              <Shield size={18} />
            </div>

            <div>
              <h3>Security</h3>

              <p>Workspace privacy and access control.</p>
            </div>
          </div>

          <div className={styles.column}>
            <div className={styles.row}>
              <div>
                <strong>Public sharing</strong>

                <span>Allow public dashboard access</span>
              </div>

              <Toggle
                active={publicSharing}
                onClick={() => setPublicSharing(!publicSharing)}
              />
            </div>

            <div className={styles.securityBox}>
              <Lock size={18} />

              <div>
                <strong>Enterprise encryption active</strong>

                <p>Workspace protected with secure storage.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              <Globe size={18} />
            </div>

            <div>
              <h3>Localization</h3>

              <p>Regional workspace preferences.</p>
            </div>
          </div>

          <div className={styles.localeGrid}>
            <button
              onClick={() => setLanguage("en")}
              className={`${styles.localeButton} ${
                language === "en" ? styles.localeActive : ""
              }`}
            >
              🇺🇸 English
            </button>

            <button
              onClick={() => setLanguage("pt")}
              className={`${styles.localeButton} ${
                language === "pt" ? styles.localeActive : ""
              }`}
            >
              🇧🇷 Português
            </button>
          </div>

          <div className={styles.liveInfo}>
            Active language: {language.toUpperCase()}
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.icon}>
              <Sparkles size={18} />
            </div>

            <div>
              <h3>Workspace Status</h3>

              <p>Operational CRM metrics.</p>
            </div>
          </div>

          <div className={styles.metrics}>
            <div>
              <strong>99.98%</strong>

              <span>Uptime</span>
            </div>

            <div>
              <strong>{activities.length}</strong>

              <span>Live activities</span>
            </div>

            <div>
              <strong>Stable</strong>

              <span>Forecast engine</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

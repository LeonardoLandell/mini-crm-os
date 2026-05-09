"use client";

import { useState } from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import styles from "./app-shell.module.css";

import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Badge,
  Drawer,
} from "@mui/material";

import {
  LayoutDashboard,
  Users,
  BarChart3,
  Bell,
  Search,
  Settings,
  Menu,
  X,
  PanelLeftClose,
} from "lucide-react";

import { CommandMenu } from "@/components/ui/comand-menu";

import { useI18n } from "@/i18n/i18n-provider";

import { LanguageSwitcher } from "@/components/language/language-switcher";

type Props = {
  children: React.ReactNode;
};

export function AppShell({ children }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  const { t } = useI18n();

  const items = [
    {
      label: t.nav.dashboard,

      icon: LayoutDashboard,

      href: "/",
    },

    {
      label: t.nav.clients,

      icon: Users,

      href: "/clients",
    },

    {
      label: t.nav.analytics,

      icon: BarChart3,

      href: "/analytics",
    },

    {
      label: t.nav.settings,

      icon: Settings,

      href: "/settings",
    },
  ];

  const NavContent = () => (
    <>
      <nav className={styles.nav}>
        {items.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${active ? styles.active : ""}`}
            >
              <Icon size={18} />

              {item.label}
            </Link>
          );
        })}
      </nav>

      <Box className={styles.sidebarFooter}>
        <Avatar
          sx={{
            width: 42,

            height: 42,
          }}
        >
          L
        </Avatar>

        <Box>
          <Typography
            sx={{
              fontSize: 14,

              fontWeight: 600,
            }}
          >
            Leonardo
          </Typography>

          <Typography className={styles.online}>Online</Typography>
        </Box>
      </Box>
    </>
  );

  return (
    <>
      <Box className={styles.layout}>
        <aside className={styles.sidebar}>
          <Box className={styles.logoArea}>
            <Box className={styles.logoGlow} />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              {t.app.name}
            </Typography>

            <Typography className={styles.version}>{t.app.suite}</Typography>
          </Box>

          <NavContent />
        </aside>

        <Drawer
          anchor="left"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          slotProps={{
            paper: {
              sx: {
                width: 290,

                background: "#050816",

                color: "#fff",

                borderRight: "1px solid rgba(255,255,255,0.06)",
              },
            },
          }}
        >
          <Box className={styles.mobileDrawer}>
            <Box className={styles.mobileDrawerHeader}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {t.app.name}
                </Typography>

                <Typography className={styles.version}>
                  {t.app.suite}
                </Typography>
              </Box>

              <IconButton
                onClick={() => setMobileOpen(false)}
                sx={{
                  color: "white",
                }}
              >
                <X size={18} />
              </IconButton>
            </Box>

            <NavContent />
          </Box>
        </Drawer>

        <main className={styles.main}>
          <header className={styles.topbar}>
            <Box className={styles.leftTopbar}>
              <IconButton
                className={styles.menuButton}
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} />
              </IconButton>
            </Box>

            <Box className={styles.search}>
              <Search size={16} />

              <input placeholder={t.app.search} />

              <Box className={styles.shortcut}>{t.app.command}</Box>
            </Box>

            <Box className={styles.topbarRight}>
              <LanguageSwitcher />

              <IconButton
                sx={{
                  color: "white",
                }}
              >
                <PanelLeftClose size={18} />
              </IconButton>

              <IconButton
                sx={{
                  color: "white",
                }}
              >
                <Badge color="primary" variant="dot">
                  <Bell size={18} />
                </Badge>
              </IconButton>

              <Avatar
                sx={{
                  width: 38,

                  height: 38,
                }}
              >
                L
              </Avatar>
            </Box>
          </header>

          <section className={styles.content}>{children}</section>
        </main>
      </Box>

      <CommandMenu />
    </>
  );
}

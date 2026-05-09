"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  InputBase,
} from "@mui/material";

import {
  Search,
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

import { useRouter } from "next/navigation";

import styles from "../ui/comand-menu.module.css";

const commands = [
  {
    label: "Dashboard",

    href: "/",

    icon: LayoutDashboard,
  },

  {
    label: "Clients",

    href: "/clients",

    icon: Users,
  },

  {
    label: "Analytics",

    href: "/analytics",

    icon: BarChart3,
  },

  {
    label: "Settings",

    href: "/settings",

    icon: Settings,
  },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState("");

  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();

        setOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filtered = commands.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            background: "rgba(10,15,28,0.96)",

            border: "1px solid rgba(255,255,255,0.06)",

            borderRadius: "28px",

            backdropFilter: "blur(18px)",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          p: 0,
        }}
      >
        <Box className={styles.searchBar}>
          <Search size={18} />

          <InputBase
            placeholder="Search commands..."
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{
              color: "white",
            }}
          />
        </Box>

        <Box className={styles.list}>
          {filtered.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.href}
                type="button"
                className={styles.item}
                onClick={() => {
                  router.push(item.href);

                  setOpen(false);
                }}
              >
                <Box className={styles.left}>
                  <Box className={styles.icon}>
                    <Icon size={18} />
                  </Box>

                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>

                <span>Open</span>
              </button>
            );
          })}
        </Box>
      </DialogContent>
    </Dialog>
  );
}

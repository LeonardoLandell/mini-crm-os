import type { Deal } from "@/types/crm";

const STORAGE_KEY = "crm-deals";

export function saveDeals(deals: Deal[]) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
}

export function loadDeals(): Deal[] {
  if (typeof window === "undefined") {
    return [];
  }

  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

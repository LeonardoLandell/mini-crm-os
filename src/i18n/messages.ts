import { en } from "./en";
import { pt } from "./pt";

export const messages = {
  pt,
  en,
};

export type Language = keyof typeof messages;

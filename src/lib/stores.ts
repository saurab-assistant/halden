import type { Store } from "./types";
import { halden } from "../data/stores/halden";
export const stores: Store[] = [halden];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);

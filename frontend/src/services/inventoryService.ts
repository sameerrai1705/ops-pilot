import { apiGet } from "./apiClient";
import type { InventoryItem } from "../types/domain";
export const getInventory = () => apiGet<InventoryItem[]>("/inventory");

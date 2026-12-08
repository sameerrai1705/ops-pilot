import { apiGet } from "./apiClient";
import type { Warehouse } from "../types/domain";
export const getWarehouses = () => apiGet<Warehouse[]>("/warehouses");

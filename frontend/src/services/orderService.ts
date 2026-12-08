import { apiGet } from "./apiClient";
import type { Order } from "../types/domain";
export const getOrders = () => apiGet<Order[]>("/orders");

import { apiGet } from "./apiClient";
import type { Shipment } from "../types/domain";
export const getShipments = () => apiGet<Shipment[]>("/shipments");

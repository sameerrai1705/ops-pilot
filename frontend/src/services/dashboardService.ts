import { apiGet } from "./apiClient";
import type { DashboardSummary } from "../types/domain";
export const getDashboardSummary = () =>
  apiGet<DashboardSummary>("/dashboard/summary");

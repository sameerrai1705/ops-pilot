package com.opspilot.dto.response;

import java.math.BigDecimal;

public record DashboardSummary(long totalOrders, BigDecimal totalRevenue, long delayedShipments, double fulfillmentRate,
		long lowStockProducts) {
}

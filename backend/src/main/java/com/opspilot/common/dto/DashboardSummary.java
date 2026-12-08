package com.opspilot.common.dto;
import java.math.BigDecimal;
public record DashboardSummary(long totalOrders,BigDecimal totalRevenue,long delayedShipments,double fulfillmentRate,long lowStockProducts){}

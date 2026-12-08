package com.opspilot.dto.response;

import java.time.Instant;

public record ShipmentResponse(String shipmentNumber, String orderNumber, String customerName, String destination,
		String carrier, Instant estimatedDelivery, String status) {
}

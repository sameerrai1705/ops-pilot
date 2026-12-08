package com.opspilot.dto.response;

public record WarehouseResponse(String code, String name, String city, String address, int capacityUnits, int usedUnits,
		int utilizationPercent, String managerName, String status) {
}

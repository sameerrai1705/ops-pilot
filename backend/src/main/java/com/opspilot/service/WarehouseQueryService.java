package com.opspilot.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.dto.response.WarehouseResponse;
import com.opspilot.repository.WarehouseRepository;
import com.opspilot.repository.InventoryRepository;
import org.springframework.stereotype.Service;

@Service
public class WarehouseQueryService {
	private static final Logger log = LoggerFactory.getLogger(WarehouseQueryService.class);
	private final WarehouseRepository warehouses;
	private final InventoryRepository inventory;

	public WarehouseQueryService(WarehouseRepository w, InventoryRepository i) {
		warehouses = w;
		inventory = i;
	}

	public java.util.List<WarehouseResponse> findAll() {
		log.debug("Building warehouse response data");
		var stocks = inventory.findAll();
		return warehouses.findAll().stream().map(w -> {
			int used = stocks.stream().filter(i -> i.getWarehouseId().equals(w.getId()))
					.mapToInt(i -> i.getQuantityOnHand()).sum();
			int capacity = w.getCapacityUnits();
			int pct = capacity == 0 ? 0 : (int) Math.round(used * 100.0 / capacity);
			return new WarehouseResponse(w.getCode(), w.getName(), w.getCity(), w.getAddress(), capacity, used, pct,
					w.getManagerName(), w.getStatus());
		}).toList();
	}
}

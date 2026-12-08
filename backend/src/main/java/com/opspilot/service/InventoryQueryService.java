package com.opspilot.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.dto.response.InventoryResponse;
import com.opspilot.repository.*;
import com.opspilot.repository.WarehouseRepository;
import org.springframework.stereotype.Service;
import java.util.stream.Collectors;

@Service
public class InventoryQueryService {
	private static final Logger log = LoggerFactory.getLogger(InventoryQueryService.class);
	private final InventoryRepository inventory;
	private final ProductRepository products;
	private final WarehouseRepository warehouses;

	public InventoryQueryService(InventoryRepository i, ProductRepository p, WarehouseRepository w) {
		inventory = i;
		products = p;
		warehouses = w;
	}

	public java.util.List<InventoryResponse> findAll() {
		log.debug("Building inventory response data");
		var pm = products.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x));
		var wm = warehouses.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x));
		return inventory.findAll().stream().map(i -> {
			var p = pm.get(i.getProductId());
			var w = wm.get(i.getWarehouseId());
			int available = i.getQuantityOnHand() - i.getQuantityReserved();
			String status = available <= 0 ? "OUT_OF_STOCK"
					: available <= i.getReorderLevel() ? "LOW_STOCK" : "HEALTHY";
			return new InventoryResponse(p == null ? "—" : p.getSku(), p == null ? "Unknown product" : p.getName(),
					p == null ? null : p.getCategory(), w == null ? "Unknown warehouse" : w.getName(),
					i.getQuantityOnHand(), i.getQuantityReserved(), available, i.getReorderLevel(), status);
		}).toList();
	}
}

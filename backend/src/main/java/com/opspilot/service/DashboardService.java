package com.opspilot.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.dto.response.DashboardSummary;
import com.opspilot.repository.OrderRepository;
import com.opspilot.repository.ShipmentRepository;
import com.opspilot.repository.InventoryRepository;
import com.opspilot.entity.InventoryEntity;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;

@Service
public class DashboardService {
	private static final Logger log = LoggerFactory.getLogger(DashboardService.class);
	private final OrderRepository orders;
	private final ShipmentRepository shipments;
	private final InventoryRepository inventory;

	public DashboardService(OrderRepository o, ShipmentRepository s, InventoryRepository i) {
		orders = o;
		shipments = s;
		inventory = i;
	}

	public DashboardSummary summary() {
		log.debug("Calculating dashboard metrics");
		var all = orders.findAll();
		long total = all.size();
		BigDecimal revenue = all.stream().map(x -> x.getTotalAmount()).reduce(BigDecimal.ZERO, BigDecimal::add);
		long delayed = shipments.findAll().stream().filter(x -> "DELAYED".equalsIgnoreCase(x.getStatus())).count();
		long fulfilled = all.stream().filter(x -> "DELIVERED".equalsIgnoreCase(x.getStatus())).count();
		long low = inventory.findAll().stream()
				.filter(x -> x.getQuantityOnHand() - x.getQuantityReserved() <= x.getReorderLevel()).count();
		double rate = total == 0 ? 0.0 : (fulfilled * 100.0 / total);
		return new DashboardSummary(total, revenue, delayed, rate, low);
	}
}

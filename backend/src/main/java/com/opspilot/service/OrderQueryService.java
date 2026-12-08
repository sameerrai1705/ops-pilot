package com.opspilot.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.dto.response.OrderResponse;
import com.opspilot.repository.*;
import com.opspilot.repository.CustomerRepository;
import com.opspilot.repository.WarehouseRepository;
import com.opspilot.repository.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrderQueryService {
	private static final Logger log = LoggerFactory.getLogger(OrderQueryService.class);
	private final OrderRepository orders;
	private final OrderItemRepository items;
	private final CustomerRepository customers;
	private final WarehouseRepository warehouses;
	private final ProductRepository products;

	public OrderQueryService(OrderRepository o, OrderItemRepository i, CustomerRepository c, WarehouseRepository w,
			ProductRepository p) {
		orders = o;
		items = i;
		customers = c;
		warehouses = w;
		products = p;
	}

	public List<OrderResponse> findAll() {
		log.debug("Building order response data");
		var os = orders.findAll(org.springframework.data.domain.Sort
				.by(org.springframework.data.domain.Sort.Direction.DESC, "createdAt"));
		var customerMap = customers.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x.getFullName()));
		var warehouseMap = warehouses.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x.getName()));
		var productMap = products.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x.getName()));
		var itemRows = items.findByOrderIdIn(os.stream().map(x -> x.getId()).toList());
		Map<Long, List<com.opspilot.entity.OrderItemEntity>> byOrder = itemRows.stream()
				.collect(Collectors.groupingBy(x -> x.getOrderId()));
		return os.stream().map(o -> {
			var its = byOrder.getOrDefault(o.getId(), List.of());
			String first = its.isEmpty() ? null : productMap.get(its.get(0).getProductId());
			int count = its.stream().mapToInt(x -> x.getQuantity()).sum();
			return new OrderResponse(o.getId(), o.getOrderNumber(),
					customerMap.getOrDefault(o.getCustomerId(), "Unknown customer"), first, o.getCreatedAt(),
					o.getTotalAmount(), o.getStatus(), warehouseMap.get(o.getWarehouseId()), count);
		}).toList();
	}
}

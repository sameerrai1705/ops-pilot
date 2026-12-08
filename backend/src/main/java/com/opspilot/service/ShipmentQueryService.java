package com.opspilot.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.dto.response.ShipmentResponse;
import com.opspilot.repository.ShipmentRepository;
import com.opspilot.repository.OrderRepository;
import com.opspilot.repository.CustomerRepository;
import org.springframework.stereotype.Service;
import java.util.stream.Collectors;

@Service
public class ShipmentQueryService {
	private static final Logger log = LoggerFactory.getLogger(ShipmentQueryService.class);
	private final ShipmentRepository shipments;
	private final OrderRepository orders;
	private final CustomerRepository customers;

	public ShipmentQueryService(ShipmentRepository s, OrderRepository o, CustomerRepository c) {
		shipments = s;
		orders = o;
		customers = c;
	}

	public java.util.List<ShipmentResponse> findAll() {
		log.debug("Building shipment response data");
		var om = orders.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x));
		var cm = customers.findAll().stream().collect(Collectors.toMap(x -> x.getId(), x -> x.getFullName()));
		return shipments.findAll().stream().map(s -> {
			var o = om.get(s.getOrderId());
			return new ShipmentResponse(s.getShipmentNumber(), o == null ? "Unknown order" : o.getOrderNumber(),
					o == null ? "Unknown customer" : cm.getOrDefault(o.getCustomerId(), "Unknown customer"),
					s.getDestination(), s.getCarrier(), s.getEstimatedDelivery(), s.getStatus());
		}).toList();
	}
}

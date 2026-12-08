package com.opspilot.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.service.OrderQueryService;
import com.opspilot.dto.response.OrderResponse;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
	private static final Logger log = LoggerFactory.getLogger(OrderController.class);
	private final OrderQueryService service;

	public OrderController(OrderQueryService s) {
		service = s;
	}

	@GetMapping
	public List<OrderResponse> findAll() {
		log.info("Fetching orders");
		return service.findAll();
	}
}

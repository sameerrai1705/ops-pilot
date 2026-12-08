package com.opspilot.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.service.ShipmentQueryService;
import com.opspilot.dto.response.ShipmentResponse;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/shipments")
public class ShipmentController {
	private static final Logger log = LoggerFactory.getLogger(ShipmentController.class);
	private final ShipmentQueryService service;

	public ShipmentController(ShipmentQueryService s) {
		service = s;
	}

	@GetMapping
	public List<ShipmentResponse> findAll() {
		log.info("Fetching shipments");
		return service.findAll();
	}
}

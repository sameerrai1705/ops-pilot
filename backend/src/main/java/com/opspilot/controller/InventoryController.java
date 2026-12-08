package com.opspilot.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.service.InventoryQueryService;
import com.opspilot.dto.response.InventoryResponse;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/inventory")
public class InventoryController {
	private static final Logger log = LoggerFactory.getLogger(InventoryController.class);
	private final InventoryQueryService service;

	public InventoryController(InventoryQueryService s) {
		service = s;
	}

	@GetMapping
	public List<InventoryResponse> findAll() {
		log.info("Fetching inventory records");
		return service.findAll();
	}
}

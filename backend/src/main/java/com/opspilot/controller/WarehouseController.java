package com.opspilot.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.service.WarehouseQueryService;
import com.opspilot.dto.response.WarehouseResponse;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/warehouses")
public class WarehouseController {
	private static final Logger log = LoggerFactory.getLogger(WarehouseController.class);
	private final WarehouseQueryService service;

	public WarehouseController(WarehouseQueryService s) {
		service = s;
	}

	@GetMapping
	public List<WarehouseResponse> findAll() {
		log.info("Fetching warehouse records");
		return service.findAll();
	}
}

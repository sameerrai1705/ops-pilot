package com.opspilot.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.opspilot.service.DashboardService;
import com.opspilot.dto.response.DashboardSummary;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {
	private static final Logger log = LoggerFactory.getLogger(DashboardController.class);
	private final DashboardService service;

	public DashboardController(DashboardService s) {
		service = s;
	}

	@GetMapping("/summary")
	public DashboardSummary summary() {
		log.info("Fetching dashboard summary");
		return service.summary();
	}
}

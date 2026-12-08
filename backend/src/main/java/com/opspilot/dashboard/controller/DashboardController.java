package com.opspilot.dashboard.controller;
import com.opspilot.dashboard.service.DashboardService; import com.opspilot.common.dto.DashboardSummary; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/dashboard") public class DashboardController { private final DashboardService service; public DashboardController(DashboardService s){service=s;} @GetMapping("/summary") public DashboardSummary summary(){return service.summary();} }

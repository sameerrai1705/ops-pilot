package com.opspilot.inventory.controller;
import com.opspilot.inventory.service.InventoryQueryService; import com.opspilot.common.dto.InventoryResponse; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/v1/inventory") public class InventoryController {private final InventoryQueryService service;public InventoryController(InventoryQueryService s){service=s;}@GetMapping public List<InventoryResponse> findAll(){return service.findAll();}}

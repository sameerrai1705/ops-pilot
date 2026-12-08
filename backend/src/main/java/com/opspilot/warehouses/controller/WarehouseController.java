package com.opspilot.warehouses.controller;
import com.opspilot.warehouses.service.WarehouseQueryService;import com.opspilot.common.dto.WarehouseResponse;import org.springframework.web.bind.annotation.*;import java.util.List;
@RestController @RequestMapping("/api/v1/warehouses") public class WarehouseController{private final WarehouseQueryService service;public WarehouseController(WarehouseQueryService s){service=s;}@GetMapping public List<WarehouseResponse> findAll(){return service.findAll();}}

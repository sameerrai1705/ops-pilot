package com.opspilot.shipping.controller;
import com.opspilot.shipping.service.ShipmentQueryService;import com.opspilot.common.dto.ShipmentResponse;import org.springframework.web.bind.annotation.*;import java.util.List;
@RestController @RequestMapping("/api/v1/shipments") public class ShipmentController{private final ShipmentQueryService service;public ShipmentController(ShipmentQueryService s){service=s;}@GetMapping public List<ShipmentResponse> findAll(){return service.findAll();}}

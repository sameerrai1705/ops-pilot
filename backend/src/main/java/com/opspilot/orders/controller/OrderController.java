package com.opspilot.orders.controller;
import com.opspilot.orders.service.OrderQueryService; import com.opspilot.common.dto.OrderResponse; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/v1/orders") public class OrderController { private final OrderQueryService service; public OrderController(OrderQueryService s){service=s;} @GetMapping public List<OrderResponse> findAll(){return service.findAll();} }

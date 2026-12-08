package com.opspilot.common.dto;
import java.time.Instant;
public record ShipmentResponse(String shipmentNumber,String orderNumber,String customerName,String destination,String carrier,Instant estimatedDelivery,String status){}

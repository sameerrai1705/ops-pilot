package com.opspilot.common.dto;
import java.math.BigDecimal; import java.time.Instant;
public record OrderResponse(Long id,String orderNumber,String customerName,String firstProductName,Instant createdAt,BigDecimal totalAmount,String status,String warehouseName,int itemCount){}

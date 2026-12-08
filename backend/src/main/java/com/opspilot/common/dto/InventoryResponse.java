package com.opspilot.common.dto;
public record InventoryResponse(String sku,String productName,String category,String warehouseName,int onHand,int reserved,int available,int reorderLevel,String status){}

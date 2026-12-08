package com.opspilot.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "orders")
public class OrderEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(name = "order_number", nullable = false, unique = true, length = 40)
	private String orderNumber;
	@Column(name = "customer_id", nullable = false)
	private Long customerId;
	@Column(name = "warehouse_id")
	private Long warehouseId;
	@Column(nullable = false, length = 24)
	private String status;
	@Column(name = "total_amount", nullable = false, precision = 14, scale = 2)
	private BigDecimal totalAmount;
	@Column(name = "created_at", nullable = false)
	private Instant createdAt;

	protected OrderEntity() {
	}

	public Long getId() {
		return id;
	}

	public String getOrderNumber() {
		return orderNumber;
	}

	public Long getCustomerId() {
		return customerId;
	}

	public Long getWarehouseId() {
		return warehouseId;
	}

	public String getStatus() {
		return status;
	}

	public BigDecimal getTotalAmount() {
		return totalAmount;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}
}

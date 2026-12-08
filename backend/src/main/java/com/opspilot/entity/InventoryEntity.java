package com.opspilot.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "inventory", uniqueConstraints = @UniqueConstraint(columnNames = { "product_id", "warehouse_id" }))
public class InventoryEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(name = "product_id", nullable = false)
	private Long productId;
	@Column(name = "warehouse_id", nullable = false)
	private Long warehouseId;
	@Column(name = "quantity_on_hand", nullable = false)
	private Integer quantityOnHand;
	@Column(name = "quantity_reserved", nullable = false)
	private Integer quantityReserved;
	@Column(name = "reorder_level", nullable = false)
	private Integer reorderLevel;

	protected InventoryEntity() {
	}

	public Long getProductId() {
		return productId;
	}

	public Long getWarehouseId() {
		return warehouseId;
	}

	public Integer getQuantityOnHand() {
		return quantityOnHand;
	}

	public Integer getQuantityReserved() {
		return quantityReserved;
	}

	public Integer getReorderLevel() {
		return reorderLevel;
	}
}

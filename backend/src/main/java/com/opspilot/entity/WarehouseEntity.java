package com.opspilot.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "warehouses")
public class WarehouseEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable = false, unique = true, length = 40)
	private String code;
	@Column(nullable = false, length = 140)
	private String name;
	@Column(nullable = false, length = 100)
	private String city;
	@Column(length = 255)
	private String address;
	@Column(name = "capacity_units", nullable = false)
	private Integer capacityUnits;
	@Column(name = "manager_name", length = 140)
	private String managerName;
	@Column(nullable = false, length = 24)
	private String status;

	protected WarehouseEntity() {
	}

	public Long getId() {
		return id;
	}

	public String getCode() {
		return code;
	}

	public String getName() {
		return name;
	}

	public String getCity() {
		return city;
	}

	public String getAddress() {
		return address;
	}

	public Integer getCapacityUnits() {
		return capacityUnits;
	}

	public String getManagerName() {
		return managerName;
	}

	public String getStatus() {
		return status;
	}
}

package com.opspilot.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "shipments")
public class ShipmentEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(name = "shipment_number", nullable = false, unique = true, length = 40)
	private String shipmentNumber;
	@Column(name = "order_id", nullable = false)
	private Long orderId;
	@Column(nullable = false, length = 100)
	private String carrier;
	@Column(name = "tracking_number", length = 100)
	private String trackingNumber;
	@Column(nullable = false, length = 255)
	private String destination;
	@Column(nullable = false, length = 24)
	private String status;
	@Column(name = "estimated_delivery")
	private Instant estimatedDelivery;

	protected ShipmentEntity() {
	}

	public Long getOrderId() {
		return orderId;
	}

	public String getShipmentNumber() {
		return shipmentNumber;
	}

	public String getCarrier() {
		return carrier;
	}

	public String getDestination() {
		return destination;
	}

	public String getStatus() {
		return status;
	}

	public Instant getEstimatedDelivery() {
		return estimatedDelivery;
	}
}

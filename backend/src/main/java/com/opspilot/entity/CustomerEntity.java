package com.opspilot.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "customers")
public class CustomerEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(name = "full_name", nullable = false, length = 160)
	private String fullName;
	@Column(nullable = false, unique = true, length = 190)
	private String email;
	@Column(length = 30)
	private String phone;
	@Column(name = "created_at", nullable = false)
	private Instant createdAt;

	protected CustomerEntity() {
	}

	public Long getId() {
		return id;
	}

	public String getFullName() {
		return fullName;
	}

	public String getEmail() {
		return email;
	}
}

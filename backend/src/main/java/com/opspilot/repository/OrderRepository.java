package com.opspilot.repository;

import com.opspilot.entity.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<OrderEntity, Long> {
	long countByStatus(String status);
}

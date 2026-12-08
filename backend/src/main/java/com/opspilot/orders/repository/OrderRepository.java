package com.opspilot.orders.repository;
import com.opspilot.orders.entity.OrderEntity; import org.springframework.data.jpa.repository.JpaRepository;
public interface OrderRepository extends JpaRepository<OrderEntity,Long>{ long countByStatus(String status); }

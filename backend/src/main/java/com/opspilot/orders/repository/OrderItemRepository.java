package com.opspilot.orders.repository;
import com.opspilot.orders.entity.OrderItemEntity; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface OrderItemRepository extends JpaRepository<OrderItemEntity,Long>{ List<OrderItemEntity> findByOrderIdIn(List<Long> orderIds); }

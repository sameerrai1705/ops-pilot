package com.opspilot.shipping.repository;
import com.opspilot.shipping.entity.ShipmentEntity; import org.springframework.data.jpa.repository.JpaRepository;
public interface ShipmentRepository extends JpaRepository<ShipmentEntity,Long>{}

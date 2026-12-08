package com.opspilot.inventory.repository;
import com.opspilot.inventory.entity.InventoryEntity; import org.springframework.data.jpa.repository.JpaRepository;
public interface InventoryRepository extends JpaRepository<InventoryEntity,Long>{}

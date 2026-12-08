package com.opspilot.inventory.repository;
import com.opspilot.inventory.entity.ProductEntity; import org.springframework.data.jpa.repository.JpaRepository;
public interface ProductRepository extends JpaRepository<ProductEntity,Long>{}

package com.opspilot.customers.repository;
import com.opspilot.customers.entity.CustomerEntity; import org.springframework.data.jpa.repository.JpaRepository;
public interface CustomerRepository extends JpaRepository<CustomerEntity,Long>{}

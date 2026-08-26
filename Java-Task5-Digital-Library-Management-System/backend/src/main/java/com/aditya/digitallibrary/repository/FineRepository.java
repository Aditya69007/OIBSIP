package com.aditya.digitallibrary.repository;

import com.aditya.digitallibrary.entity.Fine;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FineRepository extends JpaRepository<Fine, Long> {

    List<Fine> findByBorrowingId(Long borrowingId);

    List<Fine> findByPaidFalse();

    List<Fine> findByBorrowingUserId(Long userId);
}
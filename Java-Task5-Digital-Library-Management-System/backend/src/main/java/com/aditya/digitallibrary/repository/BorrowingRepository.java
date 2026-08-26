package com.aditya.digitallibrary.repository;

import com.aditya.digitallibrary.entity.Borrowing;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BorrowingRepository extends JpaRepository<Borrowing, Long> {

    List<Borrowing> findByUserId(Long userId);

    List<Borrowing> findByReturnedFalse();

    List<Borrowing> findByBookIdAndReturnedFalse(Long bookId);
}
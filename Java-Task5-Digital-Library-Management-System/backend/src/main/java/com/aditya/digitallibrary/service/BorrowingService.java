package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.Borrowing;

import java.util.List;

public interface BorrowingService {

    Borrowing issueBook(Long userId, Long bookId);

    Borrowing returnBook(Long borrowingId);

    List<Borrowing> getAllBorrowings();

    List<Borrowing> getUserBorrowings(Long userId);

    List<Borrowing> getActiveBorrowings();

    Borrowing renewBook(Long borrowingId);
}
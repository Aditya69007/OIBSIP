package com.aditya.digitallibrary.repository;

import com.aditya.digitallibrary.entity.BookReservation;
import com.aditya.digitallibrary.entity.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookReservationRepository
        extends JpaRepository<BookReservation, Long> {

    List<BookReservation> findByUserIdOrderByReservationDateDesc(Long userId);

    List<BookReservation> findByBookIdAndStatusOrderByReservationDateAsc(
            Long bookId,
            ReservationStatus status
    );

    boolean existsByUserIdAndBookIdAndStatusIn(
            Long userId,
            Long bookId,
            List<ReservationStatus> statuses
    );

    List<BookReservation> findByStatusOrderByReservationDateAsc(
            ReservationStatus status
    );

    List<BookReservation> findByBookIdAndStatusIn(
            Long bookId,
            List<ReservationStatus> statuses
    );

    List<BookReservation> findByBookIdAndStatusInOrderByReservationDateAsc(
            Long bookId,
            List<ReservationStatus> statuses
    );

    List<BookReservation> findByStatusAndExpiryDateBefore(
            ReservationStatus status,
            LocalDate date
    );
}
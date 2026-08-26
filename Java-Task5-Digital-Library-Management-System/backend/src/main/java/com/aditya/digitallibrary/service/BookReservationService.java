package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.dto.ReservationResponse;
import com.aditya.digitallibrary.entity.BookReservation;

import java.util.List;

public interface BookReservationService {

    BookReservation reserveBook(Long userId, Long bookId);

    List<ReservationResponse> getUserReservations(Long userId);

    List<ReservationResponse> getActiveReservationsForBook(Long bookId);

    void cancelReservation(Long reservationId);

    List<BookReservation> getAllReservations();

    void processExpiredReservations();

    void processBookAvailability(Long bookId);

}
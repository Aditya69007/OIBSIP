package com.aditya.digitallibrary.dto;

import com.aditya.digitallibrary.entity.ReservationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
@AllArgsConstructor
public class ReservationResponse {

    private Long id;

    private Long userId;
    private String userName;

    private Long bookId;
    private String bookTitle;

    private LocalDate reservationDate;

    private ReservationStatus status;

    private LocalDate notifiedDate;

    private LocalDate expiryDate;

    private int queuePosition;
}
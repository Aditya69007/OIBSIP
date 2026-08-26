package com.aditya.digitallibrary.config;

import com.aditya.digitallibrary.service.BookReservationService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class ReservationScheduler {

    private final BookReservationService reservationService;

    public ReservationScheduler(
            BookReservationService reservationService
    ) {
        this.reservationService = reservationService;
    }

    @Scheduled(cron = "0 0 * * * *")
    public void processExpiredReservations() {
        reservationService.processExpiredReservations();
    }
}
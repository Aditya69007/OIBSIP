package com.aditya.digitallibrary.controller;

import com.aditya.digitallibrary.dto.ReservationResponse;
import com.aditya.digitallibrary.entity.BookReservation;
import com.aditya.digitallibrary.service.BookReservationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class BookReservationController {

    private final BookReservationService reservationService;

    public BookReservationController(
            BookReservationService reservationService
    ) {
        this.reservationService = reservationService;
    }

    @PostMapping
    public ResponseEntity<BookReservation> reserveBook(
            @RequestParam Long userId,
            @RequestParam Long bookId
    ) {
        return ResponseEntity.ok(
                reservationService.reserveBook(userId, bookId)
        );
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ReservationResponse>> getUserReservations(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(
                reservationService.getUserReservations(userId)
        );
    }

        @GetMapping("/book/{bookId}")
        public ResponseEntity<List<ReservationResponse>> getBookReservations(
                @PathVariable Long bookId
        ) {
        return ResponseEntity.ok(
                reservationService.getActiveReservationsForBook(bookId)
        );
        }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Void> cancelReservation(
            @PathVariable Long id
    ) {
        reservationService.cancelReservation(id);
        return ResponseEntity.noContent().build();
    }

        @GetMapping
        public ResponseEntity<List<BookReservation>> getAllReservations() {
        return ResponseEntity.ok(
                reservationService.getAllReservations()
        );
        }

}
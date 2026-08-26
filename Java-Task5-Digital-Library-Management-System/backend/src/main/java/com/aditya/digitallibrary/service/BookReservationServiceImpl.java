package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.dto.ReservationResponse;
import com.aditya.digitallibrary.entity.Book;
import com.aditya.digitallibrary.entity.BookReservation;
import com.aditya.digitallibrary.entity.ReservationStatus;
import com.aditya.digitallibrary.entity.User;
import com.aditya.digitallibrary.repository.BookRepository;
import com.aditya.digitallibrary.repository.BookReservationRepository;
import com.aditya.digitallibrary.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookReservationServiceImpl implements BookReservationService {

    private final BookReservationRepository reservationRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private static final int RESERVATION_EXPIRY_DAYS = 3;

    public BookReservationServiceImpl(
            BookReservationRepository reservationRepository,
            UserRepository userRepository,
            BookRepository bookRepository
    ) {
        this.reservationRepository = reservationRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
    }

    @Override
    public BookReservation reserveBook(Long userId, Long bookId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() ->
                        new RuntimeException("Book not found"));

        if (book.getAvailableQuantity() > 0) {
            throw new RuntimeException(
                    "This book is currently available. You can borrow it directly."
            );
        }

        List<ReservationStatus> activeStatuses = List.of(
                ReservationStatus.WAITING,
                ReservationStatus.NOTIFIED
        );

        if (reservationRepository.existsByUserIdAndBookIdAndStatusIn(
                userId,
                bookId,
                activeStatuses
        )) {
            throw new RuntimeException(
                    "You already have an active reservation for this book."
            );
        }

        BookReservation reservation = BookReservation.builder()
                .user(user)
                .book(book)
                .reservationDate(LocalDate.now())
                .status(ReservationStatus.WAITING)
                .active(true)
                .build();

        return reservationRepository.save(reservation);
    }

    @Override
    public List<ReservationResponse> getUserReservations(Long userId) {

    List<BookReservation> userReservations =
            reservationRepository
                    .findByUserIdOrderByReservationDateDesc(userId);

    return userReservations.stream()
            .map(reservation -> {

                int queuePosition = 0;

                if (reservation.getStatus() == ReservationStatus.WAITING ||
                        reservation.getStatus() == ReservationStatus.NOTIFIED) {

                    List<BookReservation> activeReservations =
                            reservationRepository
                                    .findByBookIdAndStatusInOrderByReservationDateAsc(
                                            reservation.getBook().getId(),
                                            List.of(
                                                    ReservationStatus.NOTIFIED,
                                                    ReservationStatus.WAITING
                                            )
                                    );

                    queuePosition = java.util.stream.IntStream
                            .range(0, activeReservations.size())
                            .filter(index ->
                                    activeReservations.get(index)
                                            .getId()
                                            .equals(reservation.getId())
                            )
                            .findFirst()
                            .orElse(-1) + 1;
                }

                return ReservationResponse.builder()
                        .id(reservation.getId())

                        .userId(reservation.getUser().getId())
                        .userName(reservation.getUser().getName())

                        .bookId(reservation.getBook().getId())
                        .bookTitle(reservation.getBook().getTitle())

                        .reservationDate(reservation.getReservationDate())

                        .status(reservation.getStatus())

                        .notifiedDate(reservation.getNotifiedDate())

                        .expiryDate(reservation.getExpiryDate())

                        .queuePosition(queuePosition)

                        .build();
            })
            .toList();
}

    @Override
    public List<ReservationResponse> getActiveReservationsForBook(Long bookId) {

        List<BookReservation> reservations =
                reservationRepository
                        .findByBookIdAndStatusInOrderByReservationDateAsc(
                                bookId,
                                List.of(
                                        ReservationStatus.NOTIFIED,
                                        ReservationStatus.WAITING
                                )
                        );

        return java.util.stream.IntStream
                .range(0, reservations.size())
                .mapToObj(index -> {

                    BookReservation reservation =
                            reservations.get(index);

                    return ReservationResponse.builder()
                            .id(reservation.getId())

                            .userId(reservation.getUser().getId())
                            .userName(reservation.getUser().getName())

                            .bookId(reservation.getBook().getId())
                            .bookTitle(reservation.getBook().getTitle())

                            .reservationDate(
                                    reservation.getReservationDate()
                            )

                            .status(reservation.getStatus())

                            .notifiedDate(
                                    reservation.getNotifiedDate()
                            )

                            .expiryDate(
                                    reservation.getExpiryDate()
                            )

                            .queuePosition(index + 1)

                            .build();
                })
                .toList();
    }

    @Override
    public void cancelReservation(Long reservationId) {

        BookReservation reservation = reservationRepository
                .findById(reservationId)
                .orElseThrow(() ->
                        new RuntimeException("Reservation not found"));

        if (reservation.getStatus() != ReservationStatus.WAITING &&
                reservation.getStatus() != ReservationStatus.NOTIFIED) {

            throw new RuntimeException(
                    "This reservation can no longer be cancelled."
            );
        }

        reservation.setStatus(ReservationStatus.CANCELLED);
        reservation.setActive(false);
        reservationRepository.save(reservation);
    }

    @Override
    public List<BookReservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    @Override
    public void processExpiredReservations() {

        List<BookReservation> expiredReservations =
                reservationRepository
                        .findByStatusAndExpiryDateBefore(
                                ReservationStatus.NOTIFIED,
                                LocalDate.now()
                        );

        for (BookReservation expiredReservation : expiredReservations) {

            expiredReservation.setStatus(ReservationStatus.EXPIRED);
            expiredReservation.setActive(false);
            reservationRepository.save(expiredReservation);

            List<BookReservation> waitingReservations =
                    reservationRepository
                            .findByBookIdAndStatusOrderByReservationDateAsc(
                                    expiredReservation.getBook().getId(),
                                    ReservationStatus.WAITING
                            );

            if (!waitingReservations.isEmpty()) {

                BookReservation nextReservation =
                        waitingReservations.get(0);

                nextReservation.setStatus(ReservationStatus.NOTIFIED);
                nextReservation.setNotifiedDate(LocalDate.now());
                nextReservation.setExpiryDate(
                        LocalDate.now().plusDays(
                                RESERVATION_EXPIRY_DAYS
                        )
                );
                reservationRepository.save(nextReservation);
            }
        }
    }

    @Override
    public void processBookAvailability(Long bookId) {

    Book book = bookRepository.findById(bookId)
            .orElseThrow(() ->
                    new RuntimeException("Book not found"));

    // No available copies, so nobody can be notified
    if (book.getAvailableQuantity() <= 0) {
        return;
    }

    // Get the waiting list in FIFO order
    List<BookReservation> waitingReservations =
            reservationRepository
                    .findByBookIdAndStatusOrderByReservationDateAsc(
                            bookId,
                            ReservationStatus.WAITING
                    );

    // No users in the queue
    if (waitingReservations.isEmpty()) {
        return;
    }

    // First user in the queue
    BookReservation nextReservation =
            waitingReservations.get(0);

    nextReservation.setStatus(
            ReservationStatus.NOTIFIED
    );

    nextReservation.setNotifiedDate(
            LocalDate.now()
    );

    // User gets 2 days to borrow the book
    nextReservation.setExpiryDate(
            LocalDate.now().plusDays(2)
    );

    reservationRepository.save(nextReservation);
}

}
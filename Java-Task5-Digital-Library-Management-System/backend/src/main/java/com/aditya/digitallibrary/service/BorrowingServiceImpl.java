package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.BookReservation;
import com.aditya.digitallibrary.entity.ReservationStatus;
import com.aditya.digitallibrary.repository.BookReservationRepository;
import com.aditya.digitallibrary.entity.Book;
import com.aditya.digitallibrary.entity.Borrowing;
import com.aditya.digitallibrary.entity.Fine;
import com.aditya.digitallibrary.entity.FineType;
import com.aditya.digitallibrary.entity.User;
import com.aditya.digitallibrary.repository.BookRepository;
import com.aditya.digitallibrary.repository.BorrowingRepository;
import com.aditya.digitallibrary.repository.FineRepository;
import com.aditya.digitallibrary.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BorrowingServiceImpl implements BorrowingService {

    private static final BigDecimal FINE_PER_DAY = BigDecimal.valueOf(5);

    private final BorrowingRepository borrowingRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final FineRepository fineRepository;
    private final BookReservationRepository reservationRepository;

    public BorrowingServiceImpl(
            BorrowingRepository borrowingRepository,
            UserRepository userRepository,
            BookRepository bookRepository,
            FineRepository fineRepository,
            BookReservationRepository reservationRepository
    ) {
        this.borrowingRepository = borrowingRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
        this.fineRepository = fineRepository;
        this.reservationRepository = reservationRepository;
    }

    @Override
    public Borrowing issueBook(Long userId, Long bookId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        List<BookReservation> notifiedReservations =
                reservationRepository
                        .findByBookIdAndStatusOrderByReservationDateAsc(
                                bookId,
                                ReservationStatus.NOTIFIED
                        );

        if (!notifiedReservations.isEmpty()) {

            BookReservation notifiedReservation =
                    notifiedReservations.get(0);

            if (!notifiedReservation.getUser().getId().equals(userId)) {
                throw new RuntimeException(
                        "This book is currently reserved for another user."
                );
            }

            notifiedReservation.setStatus(ReservationStatus.FULFILLED);
            reservationRepository.save(notifiedReservation);
        }

        if (book.getAvailableQuantity() <= 0) {
            throw new RuntimeException("Book is currently unavailable");
        }

        book.setAvailableQuantity(book.getAvailableQuantity() - 1);
        bookRepository.save(book);

        Borrowing borrowing = Borrowing.builder()
                .user(user)
                .book(book)
                .issueDate(LocalDate.now())
                .dueDate(LocalDate.now().plusDays(14))
                .returned(false)
                .build();

        return borrowingRepository.save(borrowing);
    }

    @Override
    public Borrowing returnBook(Long borrowingId) {

        Borrowing borrowing = borrowingRepository.findById(borrowingId)
                .orElseThrow(() ->
                        new RuntimeException("Borrowing record not found"));

        if (borrowing.isReturned()) {
            throw new RuntimeException("Book has already been returned");
        }

        LocalDate returnDate = LocalDate.now();

        borrowing.setReturned(true);
        borrowing.setReturnDate(returnDate);

        Book book = borrowing.getBook();

        book.setAvailableQuantity(book.getAvailableQuantity() + 1);
        bookRepository.save(book);

        Borrowing savedBorrowing = borrowingRepository.save(borrowing);

        List<BookReservation> waitingReservations =
                reservationRepository
                        .findByBookIdAndStatusOrderByReservationDateAsc(
                                book.getId(),
                                ReservationStatus.WAITING
                        );

        if (!waitingReservations.isEmpty()) {

            BookReservation nextReservation =
                    waitingReservations.get(0);

            nextReservation.setStatus(ReservationStatus.NOTIFIED);
            nextReservation.setNotifiedDate(returnDate);
            nextReservation.setExpiryDate(
                    returnDate.plusDays(3)
            );

            reservationRepository.save(nextReservation);
        }

        long overdueDays = ChronoUnit.DAYS.between(
                savedBorrowing.getDueDate(),
                returnDate
        );

        /*
         * Generate automatic overdue fine only if:
         * 1. Book is returned late
         * 2. No automatic fine already exists for this borrowing
         */
        boolean automaticFineExists = fineRepository
                .findByBorrowingId(borrowingId)
                .stream()
                .anyMatch(fine ->
                        fine.getFineType() == FineType.AUTOMATIC
                );

        if (overdueDays > 0 && !automaticFineExists) {

            BigDecimal amount = FINE_PER_DAY.multiply(
                    BigDecimal.valueOf(overdueDays)
            );

            Fine fine = Fine.builder()
                    .borrowing(savedBorrowing)
                    .amount(amount)
                    .paid(false)
                    .generatedDate(returnDate)
                    .reason(
                            "Book returned " + overdueDays
                                    + " day(s) after the due date"
                    )
                    .fineType(FineType.AUTOMATIC)
                    .build();

            fineRepository.save(fine);
        }

        return savedBorrowing;
    }

    @Override
    public List<Borrowing> getAllBorrowings() {
        return borrowingRepository.findAll();
    }

    @Override
    public List<Borrowing> getUserBorrowings(Long userId) {
        return borrowingRepository.findByUserId(userId);
    }

    @Override
    public List<Borrowing> getActiveBorrowings() {
        return borrowingRepository.findByReturnedFalse();
    }
    
        @Override
        public Borrowing renewBook(Long borrowingId) {

        Borrowing borrowing = borrowingRepository.findById(borrowingId)
                .orElseThrow(() ->
                        new RuntimeException("Borrowing record not found"));

        if (borrowing.isReturned()) {
                throw new RuntimeException(
                        "Returned books cannot be renewed"
                );
        }

        borrowing.setDueDate(
                borrowing.getDueDate().plusDays(14)
        );

        return borrowingRepository.save(borrowing);
        }

}
package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.Borrowing;
import com.aditya.digitallibrary.entity.Fine;
import com.aditya.digitallibrary.entity.FineType;
import com.aditya.digitallibrary.repository.BorrowingRepository;
import com.aditya.digitallibrary.repository.FineRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class FineServiceImpl implements FineService {

    private static final BigDecimal FINE_PER_DAY = BigDecimal.valueOf(5);

    private final FineRepository fineRepository;
    private final BorrowingRepository borrowingRepository;

    public FineServiceImpl(
            FineRepository fineRepository,
            BorrowingRepository borrowingRepository
    ) {
        this.fineRepository = fineRepository;
        this.borrowingRepository = borrowingRepository;
    }

    @Override
    public Fine generateFine(Long borrowingId) {

        Borrowing borrowing = borrowingRepository.findById(borrowingId)
                .orElseThrow(() ->
                        new RuntimeException("Borrowing record not found"));

        List<Fine> existingFines = fineRepository.findByBorrowingId(borrowingId);

        if (!existingFines.isEmpty()) {
            return existingFines.get(0);
        }

        LocalDate comparisonDate = borrowing.getReturnDate() != null
                ? borrowing.getReturnDate()
                : LocalDate.now();

        long overdueDays = ChronoUnit.DAYS.between(
                borrowing.getDueDate(),
                comparisonDate
        );

        if (overdueDays <= 0) {
            throw new RuntimeException("No fine for this borrowing");
        }

        BigDecimal amount = FINE_PER_DAY.multiply(
                BigDecimal.valueOf(overdueDays)
        );

        Fine fine = Fine.builder()
                .borrowing(borrowing)
                .amount(amount)
                .paid(false)
                .generatedDate(LocalDate.now())
                .reason("Book returned " + overdueDays + " day(s) after the due date")
                .fineType(FineType.AUTOMATIC)
                .build();

        return fineRepository.save(fine);
    }

    @Override
    public Fine createManualFine(
            Long borrowingId,
            BigDecimal amount,
            String reason
    ) {

        Borrowing borrowing = borrowingRepository.findById(borrowingId)
                .orElseThrow(() ->
                        new RuntimeException("Borrowing record not found"));

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Fine amount must be greater than zero");
        }

        if (reason == null || reason.isBlank()) {
            throw new RuntimeException("Fine reason is required");
        }

        Fine fine = Fine.builder()
                .borrowing(borrowing)
                .amount(amount)
                .paid(false)
                .generatedDate(LocalDate.now())
                .reason(reason)
                .fineType(FineType.MANUAL)
                .build();

        return fineRepository.save(fine);
    }

    @Override
    public Fine markFineAsPaid(Long fineId) {

        Fine fine = fineRepository.findById(fineId)
                .orElseThrow(() -> new RuntimeException("Fine not found"));

        if (fine.isPaid()) {
            throw new RuntimeException("Fine is already paid");
        }

        fine.setPaid(true);
        fine.setPaidDate(LocalDate.now());

        return fineRepository.save(fine);
    }

    @Override
    public Fine getFineById(Long fineId) {
        return fineRepository.findById(fineId)
                .orElseThrow(() -> new RuntimeException("Fine not found"));
    }

    @Override
    public List<Fine> getAllFines() {
        return fineRepository.findAll();
    }

    @Override
    public List<Fine> getUnpaidFines() {
        return fineRepository.findByPaidFalse();
    }

    @Override
    public List<Fine> getUserFines(Long userId) {
        return fineRepository.findByBorrowingUserId(userId);
    }

    
}
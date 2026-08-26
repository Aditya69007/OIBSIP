package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.Fine;

import java.math.BigDecimal;
import java.util.List;

public interface FineService {

    Fine generateFine(Long borrowingId);

    Fine createManualFine(
            Long borrowingId,
            BigDecimal amount,
            String reason
    );

    Fine markFineAsPaid(Long fineId);

    Fine getFineById(Long fineId);

    List<Fine> getAllFines();

    List<Fine> getUnpaidFines();

    List<Fine> getUserFines(Long userId);
}
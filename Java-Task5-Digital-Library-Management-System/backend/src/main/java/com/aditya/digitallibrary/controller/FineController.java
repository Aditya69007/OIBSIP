package com.aditya.digitallibrary.controller;

import com.aditya.digitallibrary.entity.Fine;
import com.aditya.digitallibrary.service.FineService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/fines")
@CrossOrigin(origins = "*")
public class FineController {

    private final FineService fineService;

    public FineController(FineService fineService) {
        this.fineService = fineService;
    }

    @PostMapping("/generate/{borrowingId}")
    public ResponseEntity<Fine> generateFine(
            @PathVariable Long borrowingId
    ) {
        return ResponseEntity.ok(
                fineService.generateFine(borrowingId)
        );
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<Fine> markFineAsPaid(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                fineService.markFineAsPaid(id)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fine> getFineById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                fineService.getFineById(id)
        );
    }

    @GetMapping
    public ResponseEntity<List<Fine>> getAllFines() {
        return ResponseEntity.ok(
                fineService.getAllFines()
        );
    }

    @GetMapping("/unpaid")
    public ResponseEntity<List<Fine>> getUnpaidFines() {
        return ResponseEntity.ok(
                fineService.getUnpaidFines()
        );
    }

        @GetMapping("/user/{userId}")
        public ResponseEntity<List<Fine>> getUserFines(
                @PathVariable Long userId
        ) {
        return ResponseEntity.ok(
                fineService.getUserFines(userId)
        );
        }

        @PostMapping("/manual/{borrowingId}")
        public ResponseEntity<Fine> createManualFine(
                @PathVariable Long borrowingId,
                @RequestParam BigDecimal amount,
                @RequestParam String reason
        ) {
        return ResponseEntity.ok(
                fineService.createManualFine(
                        borrowingId,
                        amount,
                        reason
                )
        );
        }
}
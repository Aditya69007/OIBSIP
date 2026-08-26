package com.aditya.digitallibrary.controller;

import com.aditya.digitallibrary.entity.Borrowing;
import com.aditya.digitallibrary.service.BorrowingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/borrowings")
@CrossOrigin(origins = "*")
public class BorrowingController {

    private final BorrowingService borrowingService;

    public BorrowingController(BorrowingService borrowingService) {
        this.borrowingService = borrowingService;
    }

    @PostMapping("/issue")
    public ResponseEntity<Borrowing> issueBook(
            @RequestParam Long userId,
            @RequestParam Long bookId
    ) {
        return ResponseEntity.ok(
                borrowingService.issueBook(userId, bookId)
        );
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<Borrowing> returnBook(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                borrowingService.returnBook(id)
        );
    }

    @GetMapping
    public ResponseEntity<List<Borrowing>> getAllBorrowings() {
        return ResponseEntity.ok(
                borrowingService.getAllBorrowings()
        );
    }

    @GetMapping("/active")
    public ResponseEntity<List<Borrowing>> getActiveBorrowings() {
        return ResponseEntity.ok(
                borrowingService.getActiveBorrowings()
        );
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Borrowing>> getUserBorrowings(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(
                borrowingService.getUserBorrowings(userId)
        );
    }

        @PostMapping("/{id}/renew")
        public ResponseEntity<Borrowing> renewBook(
                @PathVariable Long id
        ) {
        return ResponseEntity.ok(
                borrowingService.renewBook(id)
        );
        }

}
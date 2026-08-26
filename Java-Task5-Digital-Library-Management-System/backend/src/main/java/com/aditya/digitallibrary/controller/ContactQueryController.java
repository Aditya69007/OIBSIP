package com.aditya.digitallibrary.controller;

import com.aditya.digitallibrary.entity.ContactQuery;
import com.aditya.digitallibrary.service.ContactQueryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact-queries")
@CrossOrigin(origins = "*")
public class ContactQueryController {

    private final ContactQueryService contactQueryService;

    public ContactQueryController(
            ContactQueryService contactQueryService
    ) {
        this.contactQueryService = contactQueryService;
    }

    @PostMapping
    public ResponseEntity<ContactQuery> submitQuery(
            @RequestBody ContactQuery contactQuery
    ) {
        return ResponseEntity.ok(
                contactQueryService.submitQuery(contactQuery)
        );
    }

    @GetMapping
    public ResponseEntity<List<ContactQuery>> getAllQueries() {
        return ResponseEntity.ok(
                contactQueryService.getAllQueries()
        );
    }

    @GetMapping("/unresolved")
    public ResponseEntity<List<ContactQuery>> getUnresolvedQueries() {
        return ResponseEntity.ok(
                contactQueryService.getUnresolvedQueries()
        );
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<ContactQuery> markAsResolved(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                contactQueryService.markAsResolved(id)
        );
    }
}
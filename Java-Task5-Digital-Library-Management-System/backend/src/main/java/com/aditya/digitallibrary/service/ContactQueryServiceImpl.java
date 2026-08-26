package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.ContactQuery;
import com.aditya.digitallibrary.repository.ContactQueryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ContactQueryServiceImpl implements ContactQueryService {

    private final ContactQueryRepository contactQueryRepository;

    public ContactQueryServiceImpl(
            ContactQueryRepository contactQueryRepository
    ) {
        this.contactQueryRepository = contactQueryRepository;
    }

    @Override
    public ContactQuery submitQuery(ContactQuery contactQuery) {
        contactQuery.setCreatedAt(LocalDateTime.now());
        contactQuery.setResolved(false);

        return contactQueryRepository.save(contactQuery);
    }

    @Override
    public List<ContactQuery> getAllQueries() {
        return contactQueryRepository.findAll();
    }

    @Override
    public List<ContactQuery> getUnresolvedQueries() {
        return contactQueryRepository.findByResolvedFalse();
    }

    @Override
    public ContactQuery markAsResolved(Long id) {
        ContactQuery query = contactQueryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Query not found"));

        query.setResolved(true);

        return contactQueryRepository.save(query);
    }
}
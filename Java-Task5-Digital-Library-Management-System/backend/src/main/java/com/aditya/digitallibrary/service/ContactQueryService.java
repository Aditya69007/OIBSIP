package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.ContactQuery;

import java.util.List;

public interface ContactQueryService {

    ContactQuery submitQuery(ContactQuery contactQuery);

    List<ContactQuery> getAllQueries();

    List<ContactQuery> getUnresolvedQueries();

    ContactQuery markAsResolved(Long id);
}
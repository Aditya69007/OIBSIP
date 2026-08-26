package com.aditya.digitallibrary.repository;

import com.aditya.digitallibrary.entity.ContactQuery;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactQueryRepository
        extends JpaRepository<ContactQuery, Long> {

    List<ContactQuery> findByResolvedFalse();

    List<ContactQuery> findByEmail(String email);
}
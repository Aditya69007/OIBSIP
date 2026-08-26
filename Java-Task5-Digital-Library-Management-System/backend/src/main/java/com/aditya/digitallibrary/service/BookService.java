package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.Book;

import java.util.List;

public interface BookService {

    Book addBook(Book book);

    Book updateBook(Long id, Book book);

    void deleteBook(Long id);

    Book getBookById(Long id);

    List<Book> getAllBooks();

    List<Book> searchBooks(String keyword);

    List<Book> getBooksByCategory(String category);
}
package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.ReservationStatus;
import com.aditya.digitallibrary.entity.Book;
import com.aditya.digitallibrary.repository.BookRepository;
import com.aditya.digitallibrary.repository.BookReservationRepository;
import com.aditya.digitallibrary.repository.BorrowingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookServiceImpl implements BookService {

    private final BookRepository bookRepository;
    private final BorrowingRepository borrowingRepository;
    private final BookReservationRepository reservationRepository;

    public BookServiceImpl(
            BookRepository bookRepository,
            BorrowingRepository borrowingRepository,
            BookReservationRepository reservationRepository
    ) {
        this.bookRepository = bookRepository;
        this.borrowingRepository = borrowingRepository;
        this.reservationRepository = reservationRepository;
    }

    @Override
    public Book addBook(Book book) {
        if (bookRepository.findByIsbn(book.getIsbn()).isPresent()) {
            throw new RuntimeException("Book with this ISBN already exists");
        }

        if (book.getAvailableQuantity() == null) {
            book.setAvailableQuantity(book.getQuantity());
        }

        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Long id, Book book) {
        Book existingBook = getBookById(id);

        existingBook.setTitle(book.getTitle());
        existingBook.setAuthor(book.getAuthor());
        existingBook.setIsbn(book.getIsbn());
        existingBook.setCategory(book.getCategory());
        existingBook.setQuantity(book.getQuantity());
        existingBook.setAvailableQuantity(book.getAvailableQuantity());

        return bookRepository.save(existingBook);
    }

    @Override
    public void deleteBook(Long id) {
        Book book = getBookById(id);

        if (!borrowingRepository.findByBookIdAndReturnedFalse(id).isEmpty()) {
            throw new RuntimeException(
                    "Cannot delete book because it currently has active borrowings"
            );
        }

        List<ReservationStatus> activeReservationStatuses = List.of(
                ReservationStatus.WAITING,
                ReservationStatus.NOTIFIED
        );
        if (!reservationRepository
                .findByBookIdAndStatusIn(
                        id,
                        activeReservationStatuses
                )
                .isEmpty()) {

            throw new RuntimeException(
                    "Cannot delete book because it has active reservations"
            );
        }

        bookRepository.delete(book);
    }

    @Override
    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Book not found"));
    }

    @Override
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @Override
    public List<Book> searchBooks(String keyword) {
        return bookRepository
                .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(
                        keyword, keyword
                );
    }

    @Override
    public List<Book> getBooksByCategory(String category) {
        return bookRepository.findByCategoryIgnoreCase(category);
    }
}
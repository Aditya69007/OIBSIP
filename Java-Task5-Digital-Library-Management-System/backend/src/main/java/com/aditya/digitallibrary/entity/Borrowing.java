package com.aditya.digitallibrary.entity;

import jakarta.persistence.*;
import lombok.*;
import com.aditya.digitallibrary.config.LocalDateConverter;
import java.time.LocalDate;

@Entity
@Table(name = "borrowings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Borrowing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @Convert(converter = LocalDateConverter.class)
    @Column(nullable = false)
    private LocalDate issueDate;

    @Convert(converter = LocalDateConverter.class)
    @Column(nullable = false)
    private LocalDate dueDate;

    @Convert(converter = LocalDateConverter.class)
    private LocalDate returnDate;

    @Column(nullable = false)
    private boolean returned;
}
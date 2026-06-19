package com.project1.project1.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// @Entity tells Spring Boot that this class represents a table in our database
@Entity
// @Table specifies the name of the database table (in PostgreSQL, we'll call it 'tasks')
@Table(name = "tasks")
public class Task {

    // @Id tells Spring Boot that this field is the Primary Key (unique identifier)
    @Id
    // @GeneratedValue tells PostgreSQL to automatically generate and increment this ID (1, 2, 3...)
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private boolean completed;

    // A default constructor is required by JPA/Hibernate
    public Task() {
    }

    // A helper constructor to easily create a task with a title
    public Task(String title) {
        this.title = title;
        this.completed = false; // By default, a new task is not completed
    }

    // Getters and Setters (needed so Spring Boot can read and update these fields)
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}

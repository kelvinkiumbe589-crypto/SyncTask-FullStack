package com.project1.project1.repository;

import com.project1.project1.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// @Repository tells Spring Boot that this interface is responsible for database operations
@Repository
// We extend JpaRepository. It takes <ModelClass, TypeOfPrimaryKey>.
// This single line gives us built-in methods like save(), findAll(), findById(), and deleteById().
public interface TaskRepository extends JpaRepository<Task, Long> {
}

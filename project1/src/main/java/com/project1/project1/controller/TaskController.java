package com.project1.project1.controller;

import com.project1.project1.model.Task;
import com.project1.project1.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// @RestController tells Spring Boot that this class handles web requests and returns data (JSON)
@RestController
// @RequestMapping sets the base URL for all endpoints in this class
@RequestMapping("/api/tasks")
// @CrossOrigin allows our frontend (running on a different port) to talk to this backend
@CrossOrigin(origins = "*")
public class TaskController {

    // @Autowired tells Spring Boot to automatically inject our TaskRepository here
    @Autowired
    private TaskRepository taskRepository;

    // 1. Get all tasks
    // GET http://localhost:8080/api/tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // 2. Create a new task
    // POST http://localhost:8080/api/tasks
    // @RequestBody translates the incoming JSON from React into a Java Task object
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskRepository.save(task);
    }

    // 3. Update task status (toggle complete/incomplete)
    // PUT http://localhost:8080/api/tasks/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Task> toggleTaskCompletion(@PathVariable Long id) {
        // Find the task by id. If it doesn't exist, return a 404 Not Found error.
        return taskRepository.findById(id)
                .map(task -> {
                    task.setCompleted(!task.isCompleted()); // Toggle status
                    Task updated = taskRepository.save(task);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. Delete a task
    // DELETE http://localhost:8080/api/tasks/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}

package com.example.todominder.config;

import com.example.todominder.model.Todo;
import com.example.todominder.repository.TodoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

    private final TodoRepository todoRepository;

    public DataLoader(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    @Override
    public void run(String... args) {
        if (todoRepository.count() == 0) {
            List<Todo> sampleTodos = List.of(
                new Todo(null, "Setup Project", "Initialize Spring Boot and React", true, null),
                new Todo(null, "Configure H2 Database", "Set up in-memory database", true, null),
                new Todo(null, "Create REST API", "Implement CRUD endpoints", false, null),
                new Todo(null, "Build React UI", "Create functional components", false, null),
                new Todo(null, "Connect Frontend to Backend", "Fetch data from API", false, null)
            );
            todoRepository.saveAll(sampleTodos);
            System.out.println("Sample todos loaded successfully.");
        }
    }
}
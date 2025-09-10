package com.knowledge.work.service;

import com.knowledge.work.entity.Task;
import com.knowledge.work.entity.TaskCategory;
import com.knowledge.work.entity.TaskDifficulty;
import com.knowledge.work.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }
    
    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }
    
    public Task saveTask(Task task) {
        return taskRepository.save(task);
    }
    
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
    
    public List<Task> getTasksByCategory(TaskCategory category) {
        return taskRepository.findByCategory(category);
    }
    
    public List<Task> getTasksByDifficulty(TaskDifficulty difficulty) {
        return taskRepository.findByDifficulty(difficulty);
    }
    
    public List<Task> getTasksByCategoryAndDifficulty(TaskCategory category, TaskDifficulty difficulty) {
        return taskRepository.findByCategoryAndDifficulty(category, difficulty);
    }
}

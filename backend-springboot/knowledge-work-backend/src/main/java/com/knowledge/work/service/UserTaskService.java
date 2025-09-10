package com.knowledge.work.service;

import com.knowledge.work.entity.UserTask;
import com.knowledge.work.entity.TaskStatus;
import com.knowledge.work.repository.UserTaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserTaskService {
    
    @Autowired
    private UserTaskRepository userTaskRepository;
    
    public List<UserTask> getAllUserTasks() {
        return userTaskRepository.findAll();
    }
    
    public Optional<UserTask> getUserTaskById(Long id) {
        return userTaskRepository.findById(id);
    }
    
    public UserTask saveUserTask(UserTask userTask) {
        return userTaskRepository.save(userTask);
    }
    
    public void deleteUserTask(Long id) {
        userTaskRepository.deleteById(id);
    }
    
    public List<UserTask> getUserTasksByUserId(Long userId) {
        return userTaskRepository.findByUserId(userId);
    }
    
    public List<UserTask> getUserTasksByUserIdAndStatus(Long userId, TaskStatus status) {
        return userTaskRepository.findByUserIdAndStatus(userId, status);
    }
    
    public Optional<UserTask> getUserTaskByUserIdAndTaskId(Long userId, Long taskId) {
        return userTaskRepository.findByUserIdAndTaskId(userId, taskId);
    }
}

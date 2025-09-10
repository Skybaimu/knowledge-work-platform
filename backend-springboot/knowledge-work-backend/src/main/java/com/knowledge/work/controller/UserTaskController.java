package com.knowledge.work.controller;

import com.knowledge.work.entity.UserTask;
import com.knowledge.work.service.UserTaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/user-tasks")
public class UserTaskController {
    
    @Autowired
    private UserTaskService userTaskService;
    
    @GetMapping
    public List<UserTask> getAllUserTasks() {
        return userTaskService.getAllUserTasks();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<UserTask> getUserTaskById(@PathVariable Long id) {
        Optional<UserTask> userTask = userTaskService.getUserTaskById(id);
        return userTask.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public UserTask createUserTask(@RequestBody UserTask userTask) {
        return userTaskService.saveUserTask(userTask);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<UserTask> updateUserTask(@PathVariable Long id, @RequestBody UserTask userTaskDetails) {
        Optional<UserTask> optionalUserTask = userTaskService.getUserTaskById(id);
        if (optionalUserTask.isPresent()) {
            UserTask userTask = optionalUserTask.get();
            userTask.setUser(userTaskDetails.getUser());
            userTask.setTask(userTaskDetails.getTask());
            userTask.setStatus(userTaskDetails.getStatus());
            userTask.setReward(userTaskDetails.getReward());
            userTask.setStartedAt(userTaskDetails.getStartedAt());
            userTask.setCompletedAt(userTaskDetails.getCompletedAt());
            UserTask updatedUserTask = userTaskService.saveUserTask(userTask);
            return ResponseEntity.ok(updatedUserTask);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUserTask(@PathVariable Long id) {
        userTaskService.deleteUserTask(id);
        return ResponseEntity.noContent().build();
    }
}

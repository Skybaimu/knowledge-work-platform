package com.knowledge.work.repository;

import com.knowledge.work.entity.UserTask;
import com.knowledge.work.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserTaskRepository extends JpaRepository<UserTask, Long> {
    List<UserTask> findByUserId(Long userId);
    List<UserTask> findByUserIdAndStatus(Long userId, TaskStatus status);
    Optional<UserTask> findByUserIdAndTaskId(Long userId, Long taskId);
    List<UserTask> findByTaskId(Long taskId);
}

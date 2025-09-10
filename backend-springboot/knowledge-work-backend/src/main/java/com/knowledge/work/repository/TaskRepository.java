package com.knowledge.work.repository;

import com.knowledge.work.entity.Task;
import com.knowledge.work.entity.TaskCategory;
import com.knowledge.work.entity.TaskDifficulty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByCategory(TaskCategory category);
    List<Task> findByDifficulty(TaskDifficulty difficulty);
    List<Task> findByCategoryAndDifficulty(TaskCategory category, TaskDifficulty difficulty);
}

package com.taskManager.taskManager.repository;

import com.taskManager.taskManager.model.TaskEntity;
import org.springframework.data.jpa.repository.JpaRepository;


public interface ITaskRespository extends JpaRepository<TaskEntity, Integer> {
}

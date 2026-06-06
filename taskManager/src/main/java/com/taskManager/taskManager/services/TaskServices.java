package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.TaskDto;
import com.taskManager.taskManager.model.TaskEntity;
import com.taskManager.taskManager.repository.ITaskRespository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskServices {

    private final ITaskRespository taskRespository;

    public List<TaskEntity> findAll() {
        return taskRespository.findAll();
    }

    public void save(TaskDto taskDto) {
        taskRespository.save(TaskEntity.builder()
                .name(taskDto.getName())
                .description(taskDto.getDescription())
                .status(taskDto.getStatus())
                .startDate(taskDto.getStartDate())
                .endDate(taskDto.getEndDate())
                .build());
    }
}

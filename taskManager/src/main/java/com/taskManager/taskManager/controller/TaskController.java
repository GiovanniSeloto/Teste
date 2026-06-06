package com.taskManager.taskManager.controller;

import com.taskManager.taskManager.dto.TaskDto;
import com.taskManager.taskManager.model.TaskEntity;
import com.taskManager.taskManager.services.TaskServices;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("v1/task")
@RequiredArgsConstructor
public class TaskController {

    private final TaskServices taskServices;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<TaskEntity> findAll(@RequestParam(required = false) Integer teamId) {
        return taskServices.findAll(teamId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void saveTask(@RequestBody TaskDto taskDto) {
        taskServices.save(taskDto);
    }
}

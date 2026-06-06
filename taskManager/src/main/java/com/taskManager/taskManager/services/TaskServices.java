package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.TaskDto;
import com.taskManager.taskManager.model.TeamEntity;
import com.taskManager.taskManager.model.TaskEntity;
import com.taskManager.taskManager.repository.ITeamRepository;
import com.taskManager.taskManager.repository.ITaskRespository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskServices {

    private final ITaskRespository taskRespository;
    private final ITeamRepository teamRepository;

    public List<TaskEntity> findAll(Integer teamId) {
        if (teamId == null) {
            return taskRespository.findAll();
        }

        return taskRespository.findByTeamId(teamId);
    }

    public void save(TaskDto taskDto) {
        TeamEntity team = null;

        if (taskDto.getTeamId() != null) {
            team = teamRepository.findById(taskDto.getTeamId())
                    .orElseThrow(() -> new RuntimeException("Equipe nao encontrada"));
        }

        taskRespository.save(TaskEntity.builder()
                .name(taskDto.getName())
                .description(taskDto.getDescription())
                .status(taskDto.getStatus())
                .startDate(taskDto.getStartDate())
                .endDate(taskDto.getEndDate())
                .team(team)
                .build());
    }
}

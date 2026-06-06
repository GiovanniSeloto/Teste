package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.TaskDto;
import com.taskManager.taskManager.enums.TaskStatus;
import com.taskManager.taskManager.model.TeamEntity;
import com.taskManager.taskManager.model.TaskEntity;
import com.taskManager.taskManager.model.UserEntity;
import com.taskManager.taskManager.repository.ITeamRepository;
import com.taskManager.taskManager.repository.ITaskRespository;
import com.taskManager.taskManager.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskServices {

    private final ITaskRespository taskRespository;
    private final ITeamRepository teamRepository;
    private final IUserRepository userRepository;

    public List<TaskEntity> findAll(Integer teamId) {
        if (teamId == null) {
            return taskRespository.findAll();
        }

        return taskRespository.findByTeamId(teamId);
    }

    public void save(TaskDto taskDto) {
        if (taskDto.getName() == null || taskDto.getName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Titulo da tarefa e obrigatorio");
        }

        if (taskDto.getDescription() == null || taskDto.getDescription().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Descricao da tarefa e obrigatoria");
        }

        if (taskDto.getStartDate() == null || taskDto.getEndDate() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Datas da tarefa sao obrigatorias");
        }

        if (taskDto.getEndDate().isBefore(taskDto.getStartDate())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Data de entrega deve ser igual ou posterior a data de inicio");
        }

        if (taskDto.getTeamId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Equipe e obrigatoria");
        }

        if (taskDto.getUserId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Usuario e obrigatorio");
        }

        TeamEntity team = teamRepository.findById(taskDto.getTeamId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Equipe nao encontrada"));

        UserEntity user = userRepository.findById(taskDto.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario nao encontrado"));

        if (!Boolean.TRUE.equals(user.getActive())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Apenas usuario gerente pode criar tarefa");
        }

        TaskEntity task = taskRespository.save(TaskEntity.builder()
                .name(taskDto.getName())
                .description(taskDto.getDescription())
                .status(taskDto.getStatus() != null ? taskDto.getStatus() : TaskStatus.pendente)
                .startDate(taskDto.getStartDate())
                .endDate(taskDto.getEndDate())
                .team(team)
                .build());

        if (user.getTasks() == null) {
            user.setTasks(new ArrayList<>());
        }

        user.getTasks().add(task);
        userRepository.save(user);
    }
}

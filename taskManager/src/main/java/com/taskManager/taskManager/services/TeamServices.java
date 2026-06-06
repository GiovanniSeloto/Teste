package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.TeamDto;
import com.taskManager.taskManager.model.TeamEntity;
import com.taskManager.taskManager.repository.ITeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeamServices {

    private final ITeamRepository teamRepository;

    public List<TeamDto> findAll() {
        return teamRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    public TeamDto save(TeamDto teamDto) {
        if (teamDto.getName() == null || teamDto.getName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome da equipe e obrigatorio");
        }

        TeamEntity team = teamRepository.save(TeamEntity.builder()
                .name(teamDto.getName())
                .description(teamDto.getDescription())
                .build());

        return toDto(team);
    }

    private TeamDto toDto(TeamEntity team) {
        return TeamDto.builder()
                .id_team(team.getId_team())
                .name(team.getName())
                .description(team.getDescription())
                .createdAt(team.getCreatedAt())
                .updatedAt(team.getUpdatedAt())
                .build();
    }
}

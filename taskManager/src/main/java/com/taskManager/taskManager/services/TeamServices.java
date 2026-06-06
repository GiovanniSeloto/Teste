package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.TeamDto;
import com.taskManager.taskManager.model.TeamEntity;
import com.taskManager.taskManager.repository.ITeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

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

    public void save(TeamDto teamDto) {
        teamRepository.save(TeamEntity.builder()
                .name(teamDto.getName())
                .description(teamDto.getDescription())
                .build());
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

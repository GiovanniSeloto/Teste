package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.UserTeamDto;
import com.taskManager.taskManager.model.TeamEntity;
import com.taskManager.taskManager.model.UserEntity;
import com.taskManager.taskManager.model.UserTeamEntity;
import com.taskManager.taskManager.repository.ITeamRepository;
import com.taskManager.taskManager.repository.IUserRepository;
import com.taskManager.taskManager.repository.IUserTeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeamMemberService {

    private final ITeamRepository teamRepository;
    private final IUserRepository userRepository;
    private final IUserTeamRepository userTeamRepository;

    @Transactional
    public UserTeamDto addUserToTeam(Integer teamId, Integer userId, String role) {
        TeamEntity team = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Equipe não encontrada"));

        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        UserTeamEntity userTeam = UserTeamEntity.builder()
                .team(team)
                .user(user)
                .role(role != null ? role : "MEMBER")
                .build();

        UserTeamEntity saved = userTeamRepository.save(userTeam);

        return UserTeamDto.builder()
                .userId(user.getId_user())
                .userName(user.getUserName())
                .userEmail(user.getUserEmail())
                .role(saved.getRole())
                .joinedAt(saved.getJoinedAt().toString())
                .build();
    }

    @Transactional
    public void removeUserFromTeam(Integer teamId, Integer userId) {
        userTeamRepository.removeMemberFromTeam(teamId, userId);
    }

    public List<UserTeamDto> getTeamMembers(Integer teamId) {
        return userTeamRepository.findMembersByTeamId(teamId).stream()
                .map(ut -> UserTeamDto.builder()
                        .userId(ut.getUser().getId_user())
                        .userName(ut.getUser().getUserName())
                        .userEmail(ut.getUser().getUserEmail())
                        .role(ut.getRole())
                        .joinedAt(ut.getJoinedAt().toString())
                        .build())
                .collect(Collectors.toList());
    }
}
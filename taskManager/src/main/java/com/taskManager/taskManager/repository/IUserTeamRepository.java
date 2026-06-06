package com.taskManager.taskManager.repository;

import com.taskManager.taskManager.model.UserTeamEntity;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IUserTeamRepository extends JpaRepository<UserTeamEntity, Integer> {

    // Buscar membros por ID da equipe - usando @Query explícito
    @Query("SELECT ut FROM UserTeamEntity ut WHERE ut.team.id_team = :teamId")
    List<UserTeamEntity> findMembersByTeamId(@Param("teamId") Integer teamId);

    // Remover membro da equipe - usando @Query explícito
    @Modifying
    @Transactional
    @Query("DELETE FROM UserTeamEntity ut WHERE ut.team.id_team = :teamId AND ut.user.id_user = :userId")
    void removeMemberFromTeam(@Param("teamId") Integer teamId, @Param("userId") Integer userId);
}
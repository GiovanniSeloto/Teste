package com.taskManager.taskManager.repository;

import com.taskManager.taskManager.model.TeamEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ITeamRepository extends JpaRepository<TeamEntity, Integer> {
}

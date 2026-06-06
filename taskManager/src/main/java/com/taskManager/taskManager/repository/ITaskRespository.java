package com.taskManager.taskManager.repository;

import com.taskManager.taskManager.model.TaskEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;


public interface ITaskRespository extends JpaRepository<TaskEntity, Integer> {
    @Query("SELECT task FROM TaskEntity task WHERE task.team.id_team = :teamId")
    List<TaskEntity> findByTeamId(@Param("teamId") Integer teamId);
}

package com.taskManager.taskManager.controller;

import com.taskManager.taskManager.dto.TeamDto;
import com.taskManager.taskManager.services.TeamServices;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/team")
@RequiredArgsConstructor
public class TeamController {

    private final TeamServices teamServices;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<TeamDto> findAll() {
        return teamServices.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void saveTeam(@RequestBody TeamDto teamDto) {
        teamServices.save(teamDto);
    }
}

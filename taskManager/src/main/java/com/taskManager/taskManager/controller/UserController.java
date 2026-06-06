package com.taskManager.taskManager.controller;

import com.taskManager.taskManager.dto.UserDto;
import com.taskManager.taskManager.model.UserEntity;
import com.taskManager.taskManager.services.UserServices;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/v1/user")
@RequiredArgsConstructor

public class UserController {

    private final UserServices userServices;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<UserEntity> findAll() {
        return userServices.findAll();

    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void saveUser(@RequestBody UserDto userDto ){

        userServices.save(userDto);
    }

}

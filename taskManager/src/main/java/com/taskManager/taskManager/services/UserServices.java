package com.taskManager.taskManager.services;

import com.taskManager.taskManager.dto.UserDto;
import com.taskManager.taskManager.model.TaskEntity;
import com.taskManager.taskManager.model.UserEntity;
import com.taskManager.taskManager.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor

public class UserServices {

    private final IUserRepository userRepository;

    public List<UserEntity> findAll(){
        return userRepository.findAll();
    }

    public void save(UserDto userDto) {
        userRepository.save(UserEntity.builder()
                        .userName(userDto.getUserName())
                        .userEmail(userDto.getUserEmail())
                        .userPassword(userDto.getUserPassword())
                        .active(userDto.getActive())
                .build());
    }
}

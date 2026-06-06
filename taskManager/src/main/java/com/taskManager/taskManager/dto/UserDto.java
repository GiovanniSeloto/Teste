package com.taskManager.taskManager.dto;

import lombok.*;

@Getter
@Setter
@ToString
@AllArgsConstructor
@Builder
public class UserDto {

    private String userName;
    private String userEmail;
    private String userPassword;
    private Boolean active;
}

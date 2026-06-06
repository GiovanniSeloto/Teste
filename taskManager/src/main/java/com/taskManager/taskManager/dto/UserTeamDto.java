package com.taskManager.taskManager.dto;

import lombok.*;

@Getter
@Setter
@ToString
@AllArgsConstructor
@Builder
public class UserTeamDto {

    private Integer userId;
    private String userName;
    private String userEmail;
    private String role;
    private String joinedAt;

}

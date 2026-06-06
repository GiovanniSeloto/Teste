package com.taskManager.taskManager.dto;

import com.taskManager.taskManager.enums.TaskStatus;
import lombok.*;

import java.time.LocalDate;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Builder
public class TaskDto {
    private String name;
    private String description;
    private TaskStatus status;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer teamId;
    private Integer userId;
}

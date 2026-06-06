package com.taskManager.taskManager.repository;

import com.taskManager.taskManager.model.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Não necessário definir notação,pois "extends" já reconhece a Interface como um BEAN
@Repository
public interface IUserRepository extends JpaRepository<UserEntity, Integer> {
}

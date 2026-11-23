package com.david.shelter.mapper;

import com.david.shelter.dto.in.UserRequest;
import com.david.shelter.dto.out.UserResponse;
import com.david.shelter.model.entity.User;
import com.david.shelter.model.enums.Role;

// no necesitamos instanciar los mappers para hacer la conversion, asi que vamos a hacer los metodos estaticos
public class UserMapper {

    public static User toEntity(UserRequest request) {
        return new User(
            null,
            request.email(), 
            request.username(),
            request.password(),
            null,
            Role.ROLE_USER
        );
    }

    public static UserResponse toResponse(User user) {
        // El DTO nunca deber de llevar la contraseña hacia fuera, las comrpobaciones sobre credenciales se quedan en el backend
        return new UserResponse(
            user.getId(),
            user.getUsername(),
            user.getEmail()
        );
    }
}

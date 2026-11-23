package com.david.shelter.dto.in;

import jakarta.validation.constraints.NotBlank;

public record UpdateUserRequest(
    
    String email,
    String username,
    @NotBlank (message = "La contraseña no puede estar vacía")
    String password,
    String newPassword,
    String passwordVerification
) {

}

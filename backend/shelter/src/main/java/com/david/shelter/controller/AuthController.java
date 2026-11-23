package com.david.shelter.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.david.shelter.dto.in.LoginRequest;
import com.david.shelter.dto.in.UserRequest;
import com.david.shelter.dto.out.LoginResponse;
import com.david.shelter.service.AuthService;
import com.david.shelter.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

// Este controlador se encarga únicamente del login, y del registro de usuario y obivamente no requiere de autenticacion de ningun tipo
@RestController // Utiliza la libreria Jackson para parsear JSON a Objeto de Java 
@RequestMapping ("/shelter")
@RequiredArgsConstructor 
public class AuthController {

    private final AuthService authService;
    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest login) {
        LoginResponse body = authService.login(login);
        return new ResponseEntity<>(body,HttpStatus.ACCEPTED);
    }
    
    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@Valid @RequestBody UserRequest dto) {
        // Primero creamos el usuario
        userService.createUser(dto);
        // Si no salto error en la creacion del usuario, podemos seguir, cogemos la contraseña del DTO, porque el mapper que usa le servicio no conluye la contraseña
        LoginRequest login = new LoginRequest(dto.email(), dto.password());

        // Ahora lo autenticamos y le devolvemos el token, para que no tenga que meter usuraio y contraseña justo despues de crear el usuario
        LoginResponse body = authService.login(login);
        return new ResponseEntity<>(body,HttpStatus.OK);
    }
}

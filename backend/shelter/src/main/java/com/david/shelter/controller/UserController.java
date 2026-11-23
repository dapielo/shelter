package com.david.shelter.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.david.shelter.dto.in.UpdateUserRequest;
import com.david.shelter.dto.out.LoginResponse;
import com.david.shelter.dto.out.UserResponse;
import com.david.shelter.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController 
@RequiredArgsConstructor 
@RequestMapping ("/shelter/user")
// Este servicio no crea usuarios, del login y el registro se encarga el AuthController, este servicio tiene dos objetivos, que los usuarios puedan
// cambiar sus datos o borrar su cuenta, y que el administrador pueda eliminar usuarios que hagan publicaciones que no cumplen con el objetivo de Shelter
public class UserController {

    private final UserService userService;

    // READ
    // listado de todos los usuatrios, solo para el admin
    @PreAuthorize ("hasRole('ADMIN')")
    @GetMapping 
    public ResponseEntity<List<UserResponse>> getUsers() {

        List<UserResponse> body = userService.getUsers();
        return new ResponseEntity<>(body,HttpStatus.OK);
    }

    // UPDATE
    @PreAuthorize ("isAuthenticated()")
    @PutMapping ("/update")
    public ResponseEntity<LoginResponse> updateUser(@Valid @RequestBody UpdateUserRequest dto) {

        LoginResponse body = userService.updateUser(dto);
        return new ResponseEntity<>(body,HttpStatus.OK);
    }

    // DELETE
    @PreAuthorize ("isAuthenticated()") 
    @DeleteMapping ("/delete/{userEmail}")
    public ResponseEntity<Void> deleteuser(@PathVariable String userEmail) {

        userService.deleteUser(userEmail);
        return new ResponseEntity<>(HttpStatus.OK);
    }

}

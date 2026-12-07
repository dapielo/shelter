import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../user/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserSession } from '../dto/UserSession';
import { Router } from '@angular/router';
import { RegisterDTO } from '../dto/RegisterDTO';
import { toast } from 'ngx-sonner';

@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule],
    templateUrl: './register.html',
    styleUrl: './register.css',
})
export class Register {

    authService = inject(AuthService);
    router = inject(Router)

    formRegister = new FormGroup({

        email: new FormControl('', [
            Validators.email,
            Validators.required
        ]),

        username: new FormControl('', [
            Validators.minLength(2),
            Validators.maxLength(30),
            // Tiene que empezar por una letra (\p{L} acepta tambien tildes y la ñ)
            Validators.pattern(/^\p{L}/u),
            Validators.required
        ]),

        password: new FormControl('', [
            Validators.minLength(8),
            Validators.maxLength(30),
            Validators.required
        ]),

        passwordVerification: new FormControl('', [
            Validators.minLength(8),
            Validators.maxLength(30),
            Validators.required
        ])
    });

    onSubmit() {

        // Tiene que ser valido y tienen que coincidir las contraseñas
        if (!this.formRegister.valid) {

            if (this.formRegister.controls.email.invalid) {
                toast.error("El email tiene un formato inválido");
                return;
            }

            if (this.formRegister.controls.username.invalid) {
                toast.error("El nombre de usuario tiene que empezar por una letra y tener entre 2 y 30 caracteres");
                return;
            }
            
            if (this.formRegister.controls.password.invalid) {
                toast.error("La contraseña tiene que tener entre 8 y 30 caracteres");
                return;
            }

            return;
        }

        if (!this.passwordMatches()) {
            toast.error("Las contraseñas no coinciden");
            return;
        }

        if (this.formRegister.controls.username.value?.trim().length === 0){
            toast.error("El nombre de usuario no puede estar vacío");
            return;
        }

        // Construimos el JSON para el body
        const user: RegisterDTO = {
            email: this.formRegister.controls.email.value!,
            username: this.formRegister.controls.username.value!,
            password: this.formRegister.controls.password.value!
        }

        // nos subscribimos a la peticion, si sale bien guardamos la sesion, si sale mal imprimimos error
        this.authService.register(user).subscribe({
            next: (data) => {
                this.authService.saveSession(data);
                this.router.navigate(["/"]);
            },
            error: (err) => {
                toast.error(err.error.message);
            }
        })
    }

    // verifica que las contraseñas coincidan
    passwordMatches(): boolean {
        return this.formRegister.get("password")?.value === this.formRegister.get("passwordVerification")?.value;
    }
}

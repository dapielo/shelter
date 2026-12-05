import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../user/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserSession } from '../dto/UserSession';
import { Router } from '@angular/router';
import { RegisterDTO } from '../dto/RegisterDTO';
import { ScrollTopOnError } from '../../shared/scroll-top-on-error';

@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule, ScrollTopOnError],
    templateUrl: './register.html',
    styleUrl: './register.css',
})
export class Register {

    authService = inject(AuthService);
    // equal: () => false -> cada set cuenta como cambio, para que la directiva haga scroll aunque se repita el mismo error
    errorMessage = signal<string>('', { equal: () => false });
    router = inject(Router)

    formRegister = new FormGroup({

        email: new FormControl('', [
            Validators.email,
            Validators.required
        ]),

        username: new FormControl('', [
            Validators.maxLength(20),
            Validators.required
        ]),

        password: new FormControl('', [
            Validators.minLength(8),
            Validators.maxLength(20),
            Validators.required
        ]),

        passwordVerification: new FormControl('', [
            Validators.minLength(8),
            Validators.maxLength(20),
            Validators.required
        ])
    });

    onSubmit() {

        // Tiene que ser valido y tienen que coincidir las contraseñas
        if (!this.formRegister.valid) {

            if (this.formRegister.controls.email.invalid) {
                this.errorMessage.set("El email tiene un formato inválido");
                return;
            }

            if (this.formRegister.controls.username.invalid) {
                this.errorMessage.set("El nombre de usuario no es correcto");
                return;
            }
            
            if (this.formRegister.controls.password.invalid) {
                this.errorMessage.set("La contraseña no tiene la longitud esperada");
                return;
            }

            return;
        }

        if (!this.passwordMatches()) {
            this.errorMessage.set("Las contraseñas no coinciden");
            return;
        }

        if (this.formRegister.controls.username.value?.trim().length === 0){
            this.errorMessage.set("El nombre de usuario no puede estar vacío");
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
                this.errorMessage.set(err.error.message);
            }
        })
    }

    // verifica que las contraseñas coincidan
    passwordMatches(): boolean {
        return this.formRegister.get("password")?.value === this.formRegister.get("passwordVerification")?.value;
    }
}

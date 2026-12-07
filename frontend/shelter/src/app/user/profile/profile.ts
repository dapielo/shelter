import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../auth-service';
import { UserSession } from '../dto/UserSession';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../user-service';
import { UserUpdateDTO } from '../dto/UserUpdateDTO';
import { HttpErrorResponse } from '@angular/common/http';
import { toast } from 'ngx-sonner';

@Component({
    selector: 'app-profile',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './profile.html',
    styleUrl: './profile.css',
})
export class Profile implements OnInit {

    auth: AuthService = inject(AuthService);
    userService: UserService = inject(UserService);
    router: Router = inject(Router);
    apikey = signal<string>('');

    // El endpoint es un patch, solo enviamos la info que queremos cambiar, por eso los campos no son obligatorios excepto la contraseña actual, que la pedimos
    // para verificar que ha sido el usuario. minLength, maxLength y pattern no saltan con el campo vacio, asi que solo validan si se escribe algo.
    userForm = new FormGroup({

        email: new FormControl(''),
        username: new FormControl('', [
            Validators.minLength(2),
            Validators.maxLength(30),
            // Tiene que empezar por una letra (\p{L} acepta tambien tildes y la ñ)
            Validators.pattern(/^\p{L}/u)
        ]),
        password: new FormControl('', Validators.required),
        newPassword: new FormControl('', [
            Validators.minLength(8),
            Validators.maxLength(30)
        ]),
        passwordVerification: new FormControl('')

    });


    ngOnInit() {

        const user = this.auth.userSession();

        if (user == null) {
            this.router.navigate(['/login']);
        }

        this.userForm.controls.email.setValue(user?.email ?? '');
        this.userForm.controls.username.setValue(user?.username ?? '');
    }

    onSubmit() {

        if (this.userForm.controls.username.invalid) {
            toast.error("El nombre de usuario tiene que empezar por una letra y tener entre 2 y 30 caracteres");
            return;
        }

        if (this.userForm.controls.newPassword.invalid) {
            toast.error("La contraseña nueva tiene que tener entre 8 y 30 caracteres");
            return;
        }

        // Si llega aqui invalido es porque no se ha metido la contraseña actual, volvemos
        if (this.userForm.invalid) {
            toast.error("Tienes que introducir la contraseña para guardar los cambios");
            return;
        }

        // Si las contraseñas nuevas no coinciden, volvemos
        if (this.userForm.controls.newPassword.value !== this.userForm.controls.passwordVerification.value) {
            toast.error("Las contraseñas no coinciden");
            return;
        }

        // si nada de lo anterior falla, enviamos los cambios, recogemos los valores del formgroup, con as UserUpdateDTO le indicamos que los recoga como un 
        // objeto de ese tipo, sabemos que los campos coinciden, si algun campo va como cadena vacía, el backend ya sabe que no se quiere cambiar
        const userUpdate: UserUpdateDTO = this.userForm.getRawValue() as UserUpdateDTO;

        this.userService.editUser(userUpdate).subscribe({
            next: (data: UserSession) => {
                this.auth.saveSession(data);
                this.router.navigate(["/"]);
            },
            error: (err: HttpErrorResponse) => {
                if (err.status === 0) {
                    toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                    return;
                }
                if (err.status === 403) {
                    toast.warning("Ha caducado la sesión");
                    this.auth.logout("/login");
                    return;
                }
                toast.error(err.error?.message ?? 'No se ha podido realizar la solicitud');
            }
        })
    }
}

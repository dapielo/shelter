import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../user/auth-service';
import { toast } from 'ngx-sonner';

@Component({
    selector: 'app-login',
    // Es un formulario reactivo, caargamos el modulo
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './login.html',
    styleUrl: './login.css',
})

export class Login implements OnInit {

    authService = inject(AuthService);
    router = inject(Router);
    // este error captura el queryParam error que le envian otros componentes bajo ciertas acciones que requieren de autenticacion
    error = input<string>();

    // en los formualrios reactivos el nombre del campo tiene que coincidir con el formControlName en el html, el primer parametro es el valor por defecto
    // el segundo parametro son loa validadores de las bibliotecas de angular (podemos crear validadores tambien)
    public formLogin = new FormGroup({
        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),

        password: new FormControl('', [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(30)
        ])
    });

    ngOnInit() {

        const error = this.error() ?? null;
        if (error) {
            toast.error(error);
        }
    }

    onSubmit() {

        if (this.formLogin.controls.email.invalid) {
            toast.error('El email no tiene el formato correcto');
            return;
        }

        if (this.formLogin.controls.password.invalid) {
            toast.error('La contraseña ha de tener entre 8 y 30 caracteres');
            return;
        }

        // Asignamos por desestructuracion, getRaValue() devuelve los valores y los asigna a las variables que coinciden en nombre, si queremos extraer
        // una en concreto seria con this.formLogin.get("email")?.value

        const { email, password } = this.formLogin.getRawValue();

        // Hacemos la llamada a la API, si sale bien guardamos los datos en la sesion, sino, imprimimos el mensaje de error.
        // hemos inyectado el router para redirigir a la pagina principal si se inicia sesion
        this.authService.login(email!, password!).subscribe({
            next: data => {
                this.authService.saveSession(data);
                this.router.navigate(['/']); // cada elemento del array es una parte de la ruta, inserta automaticamente las "/"
            },
            error: err => {
                // Este es el error del JSON que me envia el backend
                toast.error(err.error.message);
            }
        });
    }
}

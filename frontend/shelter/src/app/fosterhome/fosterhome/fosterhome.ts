import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../user/auth-service';
import { FosterHomeService } from '../foster-home-service';
import { FosterHomeDTO } from '../dto/FosterHomeDTO';
import { HttpErrorResponse } from '@angular/common/http';
import { FosterhomeCard } from '../../fosterhome/fosterhome-card/fosterhome-card';
import { PetService } from '../../pet/pet-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProvinceLabel } from '../dto/ProvinceLabel';
import { toast } from 'ngx-sonner';

@Component({
    selector: 'app-fosterhome',
    imports: [FosterhomeCard, ReactiveFormsModule],
    templateUrl: './fosterhome.html',
    styleUrl: './fosterhome.css',
})
export class Fosterhome implements OnInit {

    auth = inject(AuthService);
    fosterHomeService = inject(FosterHomeService);
    petService = inject(PetService);

    fosterHomes = signal<FosterHomeDTO[]>([]);
    loading = signal<boolean>(true);
    showAddForm = signal<boolean>(false);

    provinceSelect = Object.entries(ProvinceLabel).map(([v, l]) => ({ value: v, label: l }));

    fosterHomeForm = new FormGroup({

        name: new FormControl('', Validators.required),

        province: new FormControl('', Validators.required)
    });

    ngOnInit() {

        this.fosterHomeService.getFosterHomes().subscribe({
            next: data => {
                this.fosterHomes.set([...data]);
                this.loading.set(false);
                this.showAddForm.set(true);
            },
            error: (err: HttpErrorResponse) => {
                if (err.status === 403) {
                    toast.warning("Ha caducado la sesión");
                    this.auth.logout("/login");
                } else if (err.status === 0) {
                    this.loading.set(false);
                    toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                } else {
                    this.loading.set(false);
                    toast.error(err.error?.message ?? "No se han podido cargar los hogares");
                }
            }
        });
    }

    // capturamos el evento con el valor que emite el output de los botones de las tarjetas
    onDeletePet(petId: number, fosterhomeId: number) {

        if (confirm("Seguro que quieres borrar?")) {

            this.petService.deletePet(petId).subscribe({
                next: () => {
                    // actualizamos las casas de acoida, de cada una de ellas, expandimos el objeto y reasignamos pets filtrando si tiene un pet con el id de la que borramos
                    this.fosterHomes.update(list => list.map(fosterHome => ({ ...fosterHome, pets: fosterHome.pets?.filter(p => p.id !== petId) })));
                },
                error: (err: HttpErrorResponse) => {
                    if (err.status === 0) {
                        toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                    } else if (err.status === 403) {
                        toast.warning("Ha caducado la sesión");
                        this.auth.logout("/login");
                    } else {
                        toast.error(err.error.message);
                    }
                }
            });
        }
    }

    onDeleteFosterHome(fosterHomeId: number) {

        if (confirm("Seguro que quieres borrar el hogar? Se perderan las publicaciones de todas sus mascotas")) {

            this.fosterHomeService.deleteFosterHome(fosterHomeId).subscribe({
                next: () => { this.fosterHomes.set(this.fosterHomes().filter(f => f.id !== fosterHomeId)) },
                error: (err: HttpErrorResponse) => {
                    if (err.status === 0) {
                        toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                    } else if (err.status === 403) {
                        toast.warning("Ha caducado la sesión");
                        this.auth.logout("/login");
                    } else {
                        toast.error(err.error.message);
                    }
                }
            });
        }
    }

    // Pequeño formulario de creacion de casas de acogida
    onCreateFosterHome() {

        if (!this.fosterHomeForm.controls.name.valid) {
            toast.error("Tienes que indicar un nombre");
            return;
        }

        if (!this.fosterHomeForm.controls.province.valid) {
            toast.error("Tienes que indicar la provincia");
            return;
        }

        const fosterHome : FosterHomeDTO = {name: this.fosterHomeForm.controls.name.value!, province: this.fosterHomeForm.controls.province.value!}

        this.fosterHomeService.createFosterHome(fosterHome).subscribe({
            next: (data: FosterHomeDTO) => {
                this.fosterHomes.update(list => [...list, data]);
            },
            error: (err: HttpErrorResponse) => {
                if (err.status === 0) {
                    toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                } else if (err.status === 403) {
                    toast.warning("Ha caducado la sesión");
                    this.auth.logout("/login");
                } else {
                    toast.error(err.error.message);
                }
            }
        })
    }
}

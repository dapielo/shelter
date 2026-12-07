import { Component, inject, OnInit, signal } from '@angular/core';
import { AdoptionDTO } from '../dto/AdoptionDTO';
import { AdoptionService } from '../adoption-service';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { AuthService } from '../../user/auth-service';
import { AdoptionGrid } from '../adoption-grid/adoption-grid';
import { toast } from 'ngx-sonner';

@Component({
    selector: 'app-adoption-history',
    imports: [AdoptionGrid],
    templateUrl: './adoption-history.html',
    styleUrl: './adoption-history.css',
})
export class AdoptionHistory implements OnInit {

    adoptionService: AdoptionService = inject(AdoptionService);
    authService: AuthService = inject(AuthService);

    closedAdoptions = signal<AdoptionDTO[]>([]);
    error: boolean = false;
    loading = signal<boolean>(true);

    ngOnInit(): void {

        this.adoptionService.getHistory().subscribe({
            next: (data: AdoptionDTO[]) => {
                this.closedAdoptions.set(data);
                this.loading.set(false);
            },
            error: (err: HttpErrorResponse) => {
                if (err.status === 0) {
                    this.loading.set(false);
                    this.error = true
                    toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
                    return;
                }
                if (err.status === 403) {
                    toast.warning("Ha caducado la sesión");
                    this.authService.logout("/login");
                    return;
                }
                this.loading.set(false);
                toast.error("Ha ocurrido un error cargando los datos");
                this.error = true;
            }
        });
    }
}

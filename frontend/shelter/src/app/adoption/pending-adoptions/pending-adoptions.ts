import { Component, inject, OnInit, signal } from '@angular/core';
import { AdoptionDTO } from '../dto/AdoptionDTO';
import { AdoptionService } from '../adoption-service';
import { AdoptionGrid } from '../adoption-grid/adoption-grid';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../user/auth-service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-pending-adoptions',
  imports: [AdoptionGrid],
  templateUrl: './pending-adoptions.html',
  styleUrl: './pending-adoptions.css',
})
export class PendingAdoptions implements OnInit{

  auth = inject(AuthService);
  adoptionService = inject(AdoptionService);

  adoptionsAsOwner = signal<AdoptionDTO[]>([]);
  adoptionsAsAdopter = signal<AdoptionDTO[]>([]);
  message = signal<string>('');
  loadingOwner = signal<boolean>(true);
  loadingAdopter = signal<boolean>(true);

  // cargamos los datos al arrancar el componente
  ngOnInit(): void {
    this.loadData();
  }

  loadData() {

    this.adoptionService.getAdoptionsAsOwner().subscribe({
      next: (data) => {
        this.adoptionsAsOwner.set([...data]);
        this.loadingOwner.set(false);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 403) {
          toast.warning("Ha caducado la sesión");
          this.auth.logout("/login");
        } else if (err.status === 0) {
          this.loadingOwner.set(false);
          toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
        }else {
          this.loadingOwner.set(false);
          toast.error(err.error.message);
        }
      }
    });

    this.adoptionService.getAdoptionsAsAdopter().subscribe({
      next: (data) => {
        this.adoptionsAsAdopter.set([...data]);
        this.loadingAdopter.set(false);
      },
      error: (err: HttpErrorResponse) => {
        // Sin toast: si caduca el token fallan las dos peticiones y el aviso ya lo saca la de arriba
        if (err.status === 403) {
          this.auth.logout("/login");
        } else if (err.status === 0) {
          this.loadingAdopter.set(false);
          toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
        }else {
          this.loadingAdopter.set(false);
          toast.error(err.error.message);
        }
      }
    });
  }

  // estos métodos que son los que hemos asociado en la plantilla a los emits que nos vienen desde las cards, capturan el valor que hemos emitido 
  onAccept(adoptionId: number) {
    this.adoptionService.acceptAdoption(adoptionId).subscribe({
      next: () => {
        this.message.set("Se ha aceptado la peticion de adopción puedes consultar su email del adoptante en el apartado de historial")
        // refrescamos los datos
        this.loadData();
      },
      error: (err:HttpErrorResponse) => {
        if (err.status === 0) {
          this.message.set('');
          toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
        } else if (err.status === 403) {
          toast.warning("Ha caducado la sesión");
          this.auth.logout("/login");
        } else {
          this.message.set('');
          toast.error(err.error.message)
        }
      }
    }); 
  }

  onDecline(adoptionId: number) {
    this.adoptionService.declineAdoption(adoptionId).subscribe({
      next: () => {
        this.message.set("Se ha rechazado la peticion de adopción.")
        // refrescamos los datos
        this.loadData();
      },
      error: (err:HttpErrorResponse) => {
        if (err.status === 0) {
          this.message.set('');
          toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
        } else if (err.status === 403) {
          toast.warning("Ha caducado la sesión");
          this.auth.logout("/login");
        } else {
          this.message.set('');
          toast.error(err.error.message)
        }
      }
    });
    
  }

  onDelete(petId: number) {
    this.adoptionService.deleteAdoption(petId).subscribe({
      next: () => {
        this.message.set("Se ha eliminado la peticion de adopción.")
        // refrescamos los datos
        this.loadData();
      },
      error: (err:HttpErrorResponse) => {
        if (err.status === 0) {
          this.message.set('');
          toast.error("No se ha podido conectar con el servidor. Comprueba tu conexión");
        } else if (err.status === 403) {
          toast.warning("Ha caducado la sesión");
          this.auth.logout("/login");
        } else {
          this.message.set('');
          toast.error(err.error.message)
        }
      }
    });
    
  }
}

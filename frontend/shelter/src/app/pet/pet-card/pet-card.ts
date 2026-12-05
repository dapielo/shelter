import { Component, computed, input } from '@angular/core';
import { PetDTO } from '../dto/PetDTO';
import { SpeciesLabel } from '../dto/SpeciesLabels';
import { AgeGroupLabel } from '../../adoption/dto/AgeGroupLabel';
import { environment } from '../../../environments/environment';

@Component({
    selector: 'app-pet-card',
    imports: [],
    templateUrl: './pet-card.html',
    styleUrl: './pet-card.css',
})

export class PetCard {

    // input es un signal que recibe un parametro que le pasa el componente padre a traves de la plantilla html, required si es olbigatorio
    pet = input.required<PetDTO>();

    petFormatted = computed(() => {
        // hacemos un cambio en species (campo no nulo) y ageGroup (campo opcional) y usamos este objeto formateado para renderizar
        return {
            ...this.pet(),
            species: SpeciesLabel[this.pet().species],
            ageGroup: AgeGroupLabel[this.pet().ageGroup ?? ''] ?? 'desconocido'
        }
    });

    imgRoute = computed<string>(() => {
        return this.petFormatted().imagePath ? `${environment.api}/image/${this.petFormatted().imagePath}` : `images/default_photo.png`;
    });

    // La navegacion a la ficha ya no se hace aqui con router.navigate: la tarjeta va envuelta en un <a routerLink>
    // en el componente padre (pet-grid, fosterhome-card), asi el navegador la trata como un enlace real
}

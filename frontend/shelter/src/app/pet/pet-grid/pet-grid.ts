import { Component, input } from '@angular/core';
import { PetDTO } from '../dto/PetDTO';
import { PetCard } from '../pet-card/pet-card';
import { RouterLink } from '@angular/router';

@Component({
     selector: 'app-pet-grid',
     imports: [PetCard, RouterLink],
     templateUrl: './pet-grid.html',
     styleUrl: './pet-grid.css',
})
export class PetGrid {

     pets = input.required<PetDTO[]>();
}

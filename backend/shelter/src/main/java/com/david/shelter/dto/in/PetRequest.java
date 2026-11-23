package com.david.shelter.dto.in;

import com.david.shelter.model.enums.AgeGroup;
import com.david.shelter.model.enums.Species;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record PetRequest(
    Long id,
    @NotBlank (message = "El nombre de la mascota no puede estar vacío")
    String name,
    @NotNull (message = "Hay que indicar una especie")
    Species species,
    String breed,
    AgeGroup ageGroup,
    String info,
    @NotNull (message = "tiene que tener una casa de acogida asociada")
    Long fosterHomeId
) {

}

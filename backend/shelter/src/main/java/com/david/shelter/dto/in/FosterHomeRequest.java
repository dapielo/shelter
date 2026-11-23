package com.david.shelter.dto.in;

import com.david.shelter.model.enums.Province;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record FosterHomeRequest(
    Long id,
    @NotBlank (message = "El nombre de la casa de acogida no puede estar vacio.")
    String name,
    @NotNull (message = "Hay que indicar una provincia")
    Province province
) {

}

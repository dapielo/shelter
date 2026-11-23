package com.david.shelter.dto.out;

import java.time.LocalDate;
import com.david.shelter.model.enums.AdoptionStatus;
import com.david.shelter.model.enums.Species;

public record AdoptionResponse(
    Long id,
    Long petId,
    String petName,
    LocalDate initialDate,
    LocalDate endingDate,
    AdoptionStatus status,
    String email, // Este campo no es de la entidad, se va a rellenar en el momento de enviar la respuesta con el email que corresponda
    Species species,
    String imagePath
) {

}

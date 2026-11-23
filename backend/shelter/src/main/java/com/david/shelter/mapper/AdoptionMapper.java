package com.david.shelter.mapper;

import com.david.shelter.dto.out.AdoptionResponse;
import com.david.shelter.model.entity.Adoption;
import com.david.shelter.model.enums.AdoptionStatus;

// Este mapper solo tiene conversion a DTO, porque cuando se inicia o modifica una adopcion, el usuario lo puedo extraer del SecurityContextHolder,
// las fechas las establece el servicio y el estado tambien, como solo necesito el ID de la mascota, la voy a pedir al front como una variable de ruta
// en el endpoint correspondiente
public class AdoptionMapper {

    public static AdoptionResponse toResponse(Adoption adoption, String email) {

        return new AdoptionResponse(
            adoption.getId(), 
            adoption.getPet().getId(), 
            adoption.getPet().getName(),
            adoption.getInitialDate(), 
            adoption.getEndingDate(),
            adoption.getStatus(),
            // los emails solo se rellenan si una solicitud de adopcion ha sido aceptada
            adoption.getStatus() == AdoptionStatus.ACCEPTED ? email : null,
            adoption.getPet().getSpecies(),
            adoption.getPet().getImagePath()
        );
    }
}

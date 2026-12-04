package com.david.shelter.dto.out;

import com.david.shelter.model.enums.AgeGroup;
import com.david.shelter.model.enums.PetStatus;
import com.david.shelter.model.enums.Species;

public record PetDetailResponse(
    Long id,
    Long ownerId,
    String name,
    Species species,
    String breed,
    AgeGroup ageGroup,
    String info,
    String registeredAt,
    Long fosterHomeId,
    PetStatus status,
    String imagePath,
    Double lat,
    Double lon,
    String mapName
) {

}

package com.david.shelter.mapper;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import com.david.shelter.dto.in.PetRequest;
import com.david.shelter.dto.out.PetDetailResponse;
import com.david.shelter.dto.out.PetResponse;
import com.david.shelter.model.entity.FosterHome;
import com.david.shelter.model.entity.Pet;
import com.david.shelter.model.enums.PetStatus;

public class PetMapper {

    // Para que el mapper no tenga acceso al servicio, es este al llamarlo el que tiene que haber localizado antes el hogar de acogida
    public static Pet toEntity(PetRequest request, FosterHome fosterHome) {

        return new Pet(
            null, 
            request.name(), 
            request.species(), 
            request.breed(), 
            request.ageGroup(), 
            request.info(), 
            LocalDate.now(), 
            fosterHome,
            PetStatus.AVAILABLE,
            null
        );
    }

    public static PetResponse toResponse(Pet pet) {

        return new PetResponse(
            pet.getId(), 
            pet.getFosterHome().getUser().getId(),
            pet.getName(), 
            pet.getSpecies(), 
            pet.getBreed(), 
            pet.getAgeGroup(), 
            pet.getInfo(), 
            pet.getRegisteredAt().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")), 
            pet.getFosterHome().getId(),
            pet.getStatus(),
            pet.getImagePath()
        );
    }

    public static PetDetailResponse toResponse(Pet pet, Double lat, Double lon, String mapName) {

        return new PetDetailResponse(
            pet.getId(), 
            pet.getFosterHome().getUser().getId(),
            pet.getName(), 
            pet.getSpecies(), 
            pet.getBreed(), 
            pet.getAgeGroup(), 
            pet.getInfo(), 
            pet.getRegisteredAt().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")), 
            pet.getFosterHome().getId(),
            pet.getStatus(),
            pet.getImagePath(),
            lat,
            lon, 
            mapName
        );
    }
}

package com.david.shelter.mapper;

import java.util.List;
import com.david.shelter.dto.in.FosterHomeRequest;
import com.david.shelter.dto.out.FosterHomeResponse;
import com.david.shelter.dto.out.PetResponse;
import com.david.shelter.model.entity.FosterHome;
import com.david.shelter.model.enums.PetStatus;

public class FosterHomeMapper {

    public static FosterHome toEntity(FosterHomeRequest request) {

        // El usuario se va poder consultar en el SecurityContextHolder, y los pets son los 
        // dueños de la relacion asi que no necesito registarlos en la Entidad para guardarla/modificarla
        return new FosterHome(
            null, 
            request.name(),
            true,
            request.province(), 
            null,
            null
        );
    }

    public static FosterHomeResponse toResponse(FosterHome fosterHome, Double[] coordinates, String mapName) {

        // Tenemos que hacer un mapeo previo del List de mascotas, para convertirlo en una lista de dtos, para luego añadirselo al FosterHome mapeado
        // aprovechamos para filtar las mascotas que ya estan adoptadas, no las borramos para el historial, pero no deberian de salir cuando un usuario
        // consulte sus casas de acogida o parecería que aún estan disponibles
        List<PetResponse> petsResponse = fosterHome.getPets()
            .stream()
            .filter(pet -> pet.getStatus() == PetStatus.AVAILABLE)
            .map(pet -> PetMapper.toResponse(pet,coordinates,mapName))
            .toList();
            
        return new FosterHomeResponse(
            fosterHome.getId(), 
            fosterHome.getName(),
            fosterHome.getProvince(),
            petsResponse
        );
    }
}

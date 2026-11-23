package com.david.shelter.dto.out;

import java.util.List;
import com.david.shelter.model.enums.Province;

public record FosterHomeResponse(
    Long id,
    String name,
    Province province,
    List<PetResponse> pets 
) {

}

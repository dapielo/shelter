package com.david.shelter.dto.out;

public record LoginResponse(
    Long id,
    String username,
    String email,
    String token
) {}

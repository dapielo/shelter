package com.david.shelter.client.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties (ignoreUnknown = true)
public record YagoMapInfo(
    String tipo,
    String tipoVial,         
    String nombre,
    String municipio,                                 
    String provincia,
    Double lat,
    Double lon
) {}

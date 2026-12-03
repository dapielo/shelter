package com.david.shelter.client;

import java.util.Optional;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import com.david.shelter.client.dto.YagoMapInfo;
import com.david.shelter.model.enums.Province;
import com.david.shelter.util.Transformer;

@Service 
public class YagoMapClient {

    private RestClient restClient;

    public YagoMapClient(RestClient restClient) {
        this.restClient = RestClient.builder()
            .baseUrl("https://cu44cd5pmg.execute-api.eu-south-2.amazonaws.com")
            .defaultHeader(HttpHeaders.ACCEPT, "application/json")
            .build();
    }

    public Optional<YagoMapInfo> getGeolocation(Province province) {

        String normalizedProvince = Transformer.normalizeProvince(province);
        YagoMapInfo response = restClient
            .get()
            .uri(uri -> uri
                .path("/buscar")
                .queryParam("q", province.toString())
                .build())
            .retrieve()
            .body(YagoMapInfo.class);          

        if (response == null) {
            return Optional.empty();
        } 

        return Optional.of(response);
    }
}

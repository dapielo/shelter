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

    public YagoMapClient() {
        this.restClient = RestClient.builder()
            .baseUrl("https://cu44cd5pmg.execute-api.eu-south-2.amazonaws.com")
            .defaultHeader(HttpHeaders.ACCEPT, "application/json")
            .build();
    }

    public Optional<YagoMapInfo> getGeolocation(Province province) {

        try {

            String normalizedProvince = Transformer.normalizeProvince(province);
            YagoMapInfo[] response = restClient
            .get()
            .uri(uri -> uri
                .path("/buscar")
                .queryParam("q", normalizedProvince)
                // para meter municipio y usar q para la calle
                //    .queryParam("municipio", normalizedProvince)
                .build())
                .retrieve()
                .body(YagoMapInfo[].class);          
                
                if (response == null || response.length == 0) {
                    return Optional.empty();
                } 
                
                return Optional.of(response[0]);

            } catch (Exception e) {
                
                return Optional.empty();
            }
    }
}

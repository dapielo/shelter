package com.david.shelter.util;

import com.david.shelter.model.enums.Province;

public class Transformer {

    static public String normalizeProvince(Province p) {
        
        String province = p.toString();
        province = province.toLowerCase().replace("_", " ");
        province = province.substring(0,1).toUpperCase() + province.substring(1);
        return province;
    }
}

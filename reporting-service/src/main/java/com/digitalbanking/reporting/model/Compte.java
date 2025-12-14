package com.digitalbanking.reporting.model;

import lombok.Data;
import java.util.Date;

@Data
public class Compte {
    private Long id;
    private String name;
    private double solde;
    private Date dateCreation;
    private String type;
    private String etat;
}

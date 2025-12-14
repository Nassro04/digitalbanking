package com.digitalbanking.transaction.entities;

import com.digitalbanking.transaction.enums.TypeTransaction;
import com.digitalbanking.transaction.model.Compte;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private double montant;
    private Date date;
    @Enumerated(EnumType.STRING)
    private TypeTransaction type;
    private Long compteId;
    private Long compteDestId;
    @Transient
    private Compte compte;
    @Transient
    private Compte compteDest;
}

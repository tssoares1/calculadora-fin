package com.example.calculator.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public class CalculationRequest {

    @NotNull(message = "Valor 'a' é obrigatório")
    private BigDecimal a;

    @NotNull(message = "Valor 'b' é obrigatório")
    private BigDecimal b;

    @NotBlank(message = "Operação é obrigatória")
    private String operation; // ADD, SUBTRACT, MULTIPLY, DIVIDE

    public BigDecimal getA() {
        return a;
    }

    public void setA(BigDecimal a) {
        this.a = a;
    }

    public BigDecimal getB() {
        return b;
    }

    public void setB(BigDecimal b) {
        this.b = b;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }
}

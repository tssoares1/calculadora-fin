package com.example.calculator.controller;

import com.example.calculator.dto.CalculationRequest;
import com.example.calculator.dto.CalculationResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;

@RestController
@RequestMapping("/api/calculate")
@CrossOrigin(origins = "*") 
public class CalculatorController {

    private static final int SCALE = 2;  

    @PostMapping
    public CalculationResponse calculate(@Valid @RequestBody CalculationRequest request) {
        BigDecimal a = request.getA();
        System.out.println("chegou no back");
        BigDecimal b = request.getB();
        String operation = request.getOperation().trim().toUpperCase();

        BigDecimal result = switch (operation) {
            case "ADD" -> a.add(b);
            case "SUBTRACT" -> a.subtract(b);
            case "MULTIPLY" -> a.multiply(b);
            case "DIVIDE" -> {
                if (b.compareTo(BigDecimal.ZERO) == 0) {
                    throw new ArithmeticException("Divisão por zero não é permitida");
                }
                yield a.divide(b, SCALE + 4, RoundingMode.HALF_UP);
            }
            default -> throw new IllegalArgumentException("Operação inválida: " + operation);
        };

        return new CalculationResponse(result.setScale(SCALE, RoundingMode.HALF_UP));
    }
}

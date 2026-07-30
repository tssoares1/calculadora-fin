# Calculadora Financeira

Backend: Spring Boot 3 (Java 17) | Frontend: React + Vite

## Requisitos
- Java 17+
- Maven 3.9+ (ou use `./mvnw` se adicionar o wrapper)
- Node 18+

## Rodar o backend
```
cd backend
mvn spring-boot:run
```
Sobe em `http://localhost:8080`.

## Rodar o frontend
```
cd frontend
npm install
npm run dev
```
Sobe em `http://localhost:5173`.

## API

`POST /api/calculate`

```json
{
  "a": 10.50,
  "b": 2,
  "operation": "DIVIDE"
}
```

`operation`: `ADD` | `SUBTRACT` | `MULTIPLY` | `DIVIDE`

Resposta:
```json
{ "result": 5.25 }
```

## Detalhe importante
Valores monetários usam `BigDecimal` no backend (nunca `double`/`float`), evitando erro de arredondamento em ponto flutuante. Resultado sempre com 2 casas decimais, `RoundingMode.HALF_UP`. Divisão por zero retorna erro 400.

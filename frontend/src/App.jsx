import { useState } from 'react'

const API_URL = 'http://localhost:8080/api/calculate'

const OPERATIONS = [
  { value: 'ADD', label: '+ Soma' },
  { value: 'SUBTRACT', label: '- Subtração' },
  { value: 'MULTIPLY', label: '× Multiplicação' },
  { value: 'DIVIDE', label: '÷ Divisão' },
]

// aceita números com vírgula ou ponto, ex: "1.234,56" ou "1234.56"
function parseMoney(value) {
  const normalized = value.trim().replace(/\./g, '').replace(',', '.')
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) return null
  return normalized
}

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function App() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [operation, setOperation] = useState('ADD')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCalculate(e) {
    e.preventDefault()
    setError('')
    setResult(null)

    const parsedA = parseMoney(a)
    const parsedB = parseMoney(b)

    if (parsedA === null || parsedB === null) {
      setError('Informe valores numéricos válidos (ex: 1234,56)')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: parsedA, b: parsedB, operation }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Erro ao calcular')
        return
      }

      setResult(data.result)
    } catch {
      setError('Não foi possível conectar ao servidor. O backend está rodando?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Calculadora Financeira</h1>

      <form onSubmit={handleCalculate}>
        <label>
          Valor A
          <input
            type="text"
            inputMode="decimal"
            placeholder="0,00"
            value={a}
            onChange={(e) => setA(e.target.value)}
            required
          />
        </label>

        <label>
          Operação
          <select value={operation} onChange={(e) => setOperation(e.target.value)}>
            {OPERATIONS.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Valor B
          <input
            type="text"
            inputMode="decimal"
            placeholder="0,00"
            value={b}
            onChange={(e) => setB(e.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Calculando...' : 'Calcular'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {result !== null && (
        <div className="result">
          Resultado: <strong>{currencyFormatter.format(Number(result))}</strong>
        </div>
      )}
    </div>
  )
}

export default App

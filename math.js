import React, { useState } from 'react';
import { evaluate } from 'mathjs';

function CalculadoraExpressao() {
  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');
  const handleCalcular = () => {
    if (!expressao.trim()) {
      setErro('Digite uma expressão.');
      setResultado(null);
      return;
    }

    try {
      const res = evaluate(expressao);
      setResultado(res);
      setErro('');
    } catch (err) {
      setErro('Expressão inválida. Verifique os símbolos utilizados.');
      setResultado(null);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Calculadora de Expressões</h2>
      
      <input
        type="text"
        value={expressao}
        onChange={(e) => setExpressao(e.target.value)}
        placeholder="Ex: 2 * (5 + 10) / 3"
        style={{ padding: '8px', width: '250px', marginRight: '10px' }}
      />
      
      <button onClick={handleCalcular} style={{ padding: '8px 15px' }} disabled={!expressao.trim()}>
        Calcular
      </button>

      <div style={{ marginTop: '20px' }}>
        {erro && <p style={{ color: 'red' }}>{erro}</p>}
        {resultado !== null && (
          <p><strong>Resultado:</strong> {resultado}</p>
        )}
      </div>
    </div>
  );
}
export default CalculadoraExpressao;
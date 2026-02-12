import React, { useState } from 'react';
import { Calculator, Zap, AlertCircle, Info } from 'lucide-react';

export default function App() {
  const [sistema, setSistema] = useState('monofasico');
  const [potencia, setPotencia] = useState('');
  const [tensao, setTensao] = useState('220');
  const [distancia, setDistancia] = useState('');
  const [fatorPotencia, setFatorPotencia] = useState('0.92');
  const [quedaTensao, setQuedaTensao] = useState('2');
  const [resultado, setResultado] = useState(null);

  // Tabela de bitolas e capacidades (Amperes) - NBR 5410
  const bitolas = [
    { mm2: 1.5, amp: 15.5, ohm: 14.3 },
    { mm2: 2.5, amp: 21, ohm: 8.58 },
    { mm2: 4, amp: 28, ohm: 5.36 },
    { mm2: 6, amp: 36, ohm: 3.57 },
    { mm2: 10, amp: 50, ohm: 2.14 },
    { mm2: 16, amp: 68, ohm: 1.34 },
    { mm2: 25, amp: 89, ohm: 0.858 },
    { mm2: 35, amp: 111, ohm: 0.612 },
    { mm2: 50, amp: 134, ohm: 0.429 },
    { mm2: 70, amp: 171, ohm: 0.306 },
    { mm2: 95, amp: 207, ohm: 0.226 },
    { mm2: 120, amp: 239, ohm: 0.179 },
    { mm2: 150, amp: 272, ohm: 0.143 },
    { mm2: 185, amp: 310, ohm: 0.116 },
    { mm2: 240, amp: 364, ohm: 0.089 }
  ];

  const calcular = () => {
    const P = parseFloat(potencia);
    const V = parseFloat(tensao);
    const L = parseFloat(distancia);
    const fp = parseFloat(fatorPotencia);
    const qtMax = parseFloat(quedaTensao);

    if (!P || !V || !L || !fp || !qtMax) {
      alert('Preencha todos os campos corretamente');
      return;
    }

    let corrente;
    let fatorSistema;

    // Cálculo da corrente de projeto
    switch(sistema) {
      case 'monofasico':
        corrente = P / (V * fp);
        fatorSistema = 2; // ida e volta
        break;
      case 'bifasico':
        corrente = P / (V * fp);
        fatorSistema = 2;
        break;
      case 'trifasico':
        corrente = P / (Math.sqrt(3) * V * fp);
        fatorSistema = Math.sqrt(3);
        break;
      default:
        corrente = 0;
        fatorSistema = 1;
    }

    // Aplicar fator de correção (1.25 para segurança)
    const correnteCorrigida = corrente * 1.25;

    // Selecionar bitola por corrente
    let bitolaCorrente = bitolas.find(b => b.amp >= correnteCorrigida);
    
    if (!bitolaCorrente) {
      setResultado({
        erro: 'Corrente muito alta! Necessário dividir o circuito ou usar condutores em paralelo.'
      });
      return;
    }

    // Verificar queda de tensão
    let bitolaFinal = bitolaCorrente;
    
    for (let bitola of bitolas) {
      if (bitola.mm2 < bitolaCorrente.mm2) continue;
      
      // Cálculo da queda de tensão: ΔV = (ρ × L × I) / S
      // Para sistemas: mono/bi = 2×L, trifásico = √3×L
      const quedaCalculada = (bitola.ohm * L * corrente * fatorSistema / 1000 / V) * 100;
      
      if (quedaCalculada <= qtMax) {
        bitolaFinal = bitola;
        break;
      }
    }

    // Recalcular queda de tensão final
    const quedaFinal = (bitolaFinal.ohm * L * corrente * fatorSistema / 1000 / V) * 100;

    setResultado({
      corrente: corrente.toFixed(2),
      correnteCorrigida: correnteCorrigida.toFixed(2),
      bitolaCorrente: bitolaCorrente.mm2,
      bitolaFinal: bitolaFinal.mm2,
      capacidadeCabo: bitolaFinal.amp,
      quedaTensaoCalculada: quedaFinal.toFixed(2),
      quedaTensaoVolts: (V * quedaFinal / 100).toFixed(2),
      tensaoFinal: (V * (1 - quedaFinal/100)).toFixed(2)
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
            <div className="flex items-center gap-3">
              <Zap className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">Calculadora de Bitola de Cabos</h1>
                <p className="text-blue-100 mt-1">Sistema profissional baseado na NBR 5410</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Tipo de Sistema */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Tipo de Sistema
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'monofasico', label: 'Monofásico', desc: 'Fase + Neutro' },
                  { value: 'bifasico', label: 'Bifásico', desc: '2 Fases' },
                  { value: 'trifasico', label: 'Trifásico', desc: '3 Fases' }
                ].map(tipo => (
                  <button
                    key={tipo.value}
                    onClick={() => setSistema(tipo.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      sistema === tipo.value
                        ? 'border-blue-600 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-800">{tipo.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{tipo.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Campos de entrada */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Potência (W)
                </label>
                <input
                  type="number"
                  value={potencia}
                  onChange={(e) => setPotencia(e.target.value)}
                  placeholder="Ex: 5000"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tensão (V)
                </label>
                <select
                  value={tensao}
                  onChange={(e) => setTensao(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                >
                  <option value="127">127V (Monofásico)</option>
                  <option value="220">220V (Bifásico/Trifásico)</option>
                  <option value="380">380V (Trifásico)</option>
                  <option value="440">440V (Trifásico)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Distância (m)
                </label>
                <input
                  type="number"
                  value={distancia}
                  onChange={(e) => setDistancia(e.target.value)}
                  placeholder="Ex: 30"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fator de Potência
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={fatorPotencia}
                  onChange={(e) => setFatorPotencia(e.target.value)}
                  placeholder="0.92"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Queda de Tensão Máxima (%)
                </label>
                <select
                  value={quedaTensao}
                  onChange={(e) => setQuedaTensao(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
                >
                  <option value="2">2% (Iluminação)</option>
                  <option value="4">4% (Motores/Tomadas)</option>
                  <option value="5">5% (Máximo NBR 5410)</option>
                </select>
              </div>
            </div>

            {/* Botão Calcular */}
            <button
              onClick={calcular}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Calculator className="w-6 h-6" />
              Calcular Bitola
            </button>

            {/* Resultados */}
            {resultado && !resultado.erro && (
              <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-green-600" />
                  Resultados do Dimensionamento
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Corrente Nominal</div>
                    <div className="text-2xl font-bold text-gray-800">{resultado.corrente} A</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Corrente de Projeto (×1.25)</div>
                    <div className="text-2xl font-bold text-gray-800">{resultado.correnteCorrigida} A</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm col-span-2">
                    <div className="text-sm text-gray-600 mb-1">Bitola Recomendada</div>
                    <div className="text-4xl font-bold text-green-600">{resultado.bitolaFinal} mm²</div>
                    <div className="text-sm text-gray-500 mt-2">
                      Capacidade: {resultado.capacidadeCabo} A
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Queda de Tensão</div>
                    <div className="text-2xl font-bold text-gray-800">{resultado.quedaTensaoCalculada}%</div>
                    <div className="text-sm text-gray-500 mt-1">({resultado.quedaTensaoVolts} V)</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Tensão Final na Carga</div>
                    <div className="text-2xl font-bold text-gray-800">{resultado.tensaoFinal} V</div>
                  </div>
                </div>

                {resultado.bitolaCorrente !== resultado.bitolaFinal && (
                  <div className="mt-4 bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-blue-800">
                        <strong>Nota:</strong> A bitola por corrente seria {resultado.bitolaCorrente} mm², 
                        mas foi aumentada para {resultado.bitolaFinal} mm² devido à queda de tensão na distância especificada.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {resultado && resultado.erro && (
              <div className="mt-8 bg-red-50 border-l-4 border-red-600 p-4 rounded">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div className="text-sm text-red-800">{resultado.erro}</div>
                </div>
              </div>
            )}

            {/* Informações técnicas */}
            <div className="mt-8 bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Informações Técnicas
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Cálculo baseado na NBR 5410 (Instalações Elétricas de Baixa Tensão)</li>
                <li>• Fator de correção de 1.25 aplicado para segurança</li>
                <li>• Temperatura ambiente considerada: 30°C</li>
                <li>• Isolação: PVC/EPR (Método B1 - Eletrodutos embutidos)</li>
                <li>• Resistividade do cobre: 0.0175 Ω·mm²/m a 20°C</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

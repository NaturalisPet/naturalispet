import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { toxicFoods } from '../data/toxicFoods';

export function SafetySection() {
  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-5 shadow-lg">
      <div className="flex items-start gap-3 mb-5">
        <ShieldAlert className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
        <div>
          <h2 className="text-xl text-red-900 mb-2">Alimentos Proibidos</h2>
          <p className="text-red-800 text-sm leading-relaxed">
            Esta lista não é exaustiva, mas <strong>NUNCA</strong> ofereça ao seu pet:
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-3 mb-5">
        {toxicFoods.map((food, index) => (
          <div key={index} className="bg-white p-4 rounded-xl border-2 border-red-100 shadow-sm">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-900 mb-1 text-sm">{food.name}</h3>
                {food.description && (
                  <p className="text-xs text-red-700 leading-relaxed">{food.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white rounded-xl border-2 border-red-200 shadow-sm">
        <h3 className="text-red-900 mb-2 text-sm">💊 Consulte Sempre o Seu Veterinário</h3>
        <p className="text-red-800 text-xs leading-relaxed">
          Antes de introduzir qualquer novo alimento ou alterar significativamente a dieta do seu pet, 
          converse com seu veterinário. Ele é a única pessoa qualificada para validar o que é melhor 
          para a saúde do seu animal.
        </p>
      </div>
    </div>
  );
}
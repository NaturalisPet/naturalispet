import { Heart } from 'lucide-react';

export function IntroSection() {
  return (
    <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-2xl p-5 border-2 border-emerald-200 shadow-lg">
      <div className="flex items-start gap-3 mb-4">
        <Heart className="w-8 h-8 text-emerald-600 flex-shrink-0 mt-1" />
        <div>
          <h2 className="text-xl text-gray-900 mb-4">Cozinhar é um Ato de Amor</h2>
          <div className="space-y-3 text-gray-700 leading-relaxed text-sm">
            <p>
              Quando olhamos para o nosso melhor amigo—seja ele um companheiro de sofá que ronrona 
              ou um explorador animado que abana o rabo—, o desejo de cuidar dele é instintivo. 
              Queremos dar o melhor, porque eles nos dão tudo.
            </p>
            <p>
              No entanto, a vida moderna muitas vezes nos coloca no piloto automático. Recorremos 
              a alimentos processados pela conveniência, sempre com uma pontinha de culpa, nos 
              perguntando: "Será que estou fazendo o suficiente?"
            </p>
            <p>
              Este guia nasceu desse sentimento. Ele é sobre transformar essa preocupação em ação, 
              e essa ação em saúde. É sobre retomar o controle da tigela de comida do seu pet, 
              não como uma obrigação, mas como um gesto de carinho.
            </p>
            <p className="text-emerald-800 bg-white p-3 rounded-xl border border-emerald-200 text-sm">
              As 50 receitas a seguir são mais do que apenas comida. Elas são uma forma de conexão. 
              São petiscos que fazem os olhos brilharem, refeições que trazem vitalidade e bolos 
              que celebram mais um ano de companhia.
            </p>
            <p className="text-base">
              <strong>Você não precisa ser um chef. Você só precisa amar seu pet.</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
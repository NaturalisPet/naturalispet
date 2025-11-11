import { Recipe } from '../types/recipe';
import { X, Dog, Cat, Heart } from 'lucide-react';
import { useEffect } from 'react';

interface RecipeModalProps {
  recipe: Recipe;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
}

export function RecipeModal({ recipe, isFavorite, onClose, onToggleFavorite }: RecipeModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const categoryColors = {
    meal: 'bg-blue-50 text-blue-700 border-blue-200',
    baked: 'bg-orange-50 text-orange-700 border-orange-200',
    frozen: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    special: 'bg-pink-50 text-pink-700 border-pink-200'
  };

  const categoryLabels = {
    meal: 'Refeição',
    baked: 'Assado',
    frozen: 'Gelado',
    special: 'Especial'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-end">
      <div className="bg-white rounded-t-3xl w-full max-h-[92vh] overflow-y-auto animate-slide-up">
        {/* Header Sticky */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex justify-between items-start z-10 rounded-t-3xl">
          <div className="flex-1 pr-3">
            <h2 className="text-xl text-gray-900 mb-3 leading-tight pr-2">{recipe.title}</h2>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-3 py-1.5 rounded-full text-xs border ${categoryColors[recipe.category]}`}>
                {categoryLabels[recipe.category]}
              </span>
              {recipe.petType === 'dog' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Dog className="w-4 h-4" />
                  Cães
                </span>
              )}
              {recipe.petType === 'cat' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Cat className="w-4 h-4" />
                  Gatos
                </span>
              )}
              {recipe.petType === 'both' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Dog className="w-4 h-4" />
                  <Cat className="w-4 h-4" />
                  Ambos
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(recipe.id);
              }}
              className="p-2 active:bg-gray-50 rounded-full transition-colors"
            >
              <Heart
                className={`w-6 h-6 transition-colors ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
                }`}
              />
            </button>
            <button
              onClick={onClose}
              className="p-2 active:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-6 pb-8">
          <div className="mb-6">
            <h3 className="text-base text-gray-900 mb-3 uppercase tracking-wide">Ingredientes</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start bg-gray-50 p-3 rounded-xl">
                  <span className="text-emerald-600 mr-3 text-base flex-shrink-0 mt-0.5">•</span>
                  <span className="text-gray-700 text-sm leading-relaxed">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-base text-gray-900 mb-3 uppercase tracking-wide">Modo de Preparo</h3>
            <p className="text-sm text-gray-700 leading-relaxed bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-100">{recipe.instructions}</p>
          </div>

          <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
            <p className="text-xs text-amber-900 leading-relaxed">
              <strong className="block mb-2 text-sm">⚠️ Importante:</strong> 
              Consulte sempre seu veterinário antes de introduzir novos alimentos na dieta do seu pet. Moderação é essencial!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Recipe } from '../types/recipe';
import { Dog, Cat, Heart } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClick: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite, onClick }: RecipeCardProps) {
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
    <div 
      className="bg-white rounded-2xl shadow-md active:shadow-xl transition-all overflow-hidden active:scale-[0.98] border border-gray-100"
      onClick={() => onClick(recipe)}
    >
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className="text-lg text-gray-900 mb-3 leading-tight">
              {recipe.title}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-3 py-1.5 rounded-full text-xs border ${categoryColors[recipe.category]}`}>
                {categoryLabels[recipe.category]}
              </span>
              {recipe.petType === 'dog' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Dog className="w-3.5 h-3.5" />
                  <span>Cães</span>
                </span>
              )}
              {recipe.petType === 'cat' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Cat className="w-3.5 h-3.5" />
                  <span>Gatos</span>
                </span>
              )}
              {recipe.petType === 'both' && (
                <span className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-full">
                  <Dog className="w-3.5 h-3.5" />
                  <Cat className="w-3.5 h-3.5" />
                  <span>Ambos</span>
                </span>
              )}
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            className="flex-shrink-0 p-2 active:bg-gray-50 rounded-full transition-colors"
          >
            <Heart
              className={`w-7 h-7 transition-all ${
                isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400'
              }`}
            />
          </button>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
          {recipe.ingredients.slice(0, 3).join(' • ')}
          {recipe.ingredients.length > 3 && '...'}
        </p>
      </div>
    </div>
  );
}
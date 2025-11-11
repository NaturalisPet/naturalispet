import { Dog, Cat, ChefHat, Snowflake, Cookie, Cake } from 'lucide-react';

interface FilterBarProps {
  petType: string;
  category: string;
  onPetTypeChange: (type: string) => void;
  onCategoryChange: (category: string) => void;
}

export function FilterBar({ petType, category, onPetTypeChange, onCategoryChange }: FilterBarProps) {
  const petTypes = [
    { value: 'all', label: 'Todos', icon: null },
    { value: 'dog', label: 'Cães', icon: Dog },
    { value: 'cat', label: 'Gatos', icon: Cat }
  ];

  const categories = [
    { value: 'all', label: 'Todas', icon: ChefHat },
    { value: 'meal', label: 'Refeições', icon: ChefHat },
    { value: 'baked', label: 'Assados', icon: Cookie },
    { value: 'frozen', label: 'Gelados', icon: Snowflake },
    { value: 'special', label: 'Especiais', icon: Cake }
  ];

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-3 text-sm uppercase tracking-wide text-gray-600">Tipo de Pet</p>
        <div className="flex flex-wrap gap-2">
          {petTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.value}
                onClick={() => onPetTypeChange(type.value)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm sm:text-base ${
                  petType === type.value
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm uppercase tracking-wide text-gray-600">Categoria</p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.value}
                onClick={() => onCategoryChange(cat.value)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm sm:text-base ${
                  category === cat.value
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { SafetySection } from './components/SafetySection';
import { IntroSection } from './components/IntroSection';
import { InstallPrompt } from './components/InstallPrompt';
import { recipes } from './data/recipes';
import { Recipe } from './types/recipe';
import { Heart, Book, Info } from 'lucide-react';

type ViewMode = 'recipes' | 'intro' | 'safety';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [petTypeFilter, setPetTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('recipes');

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('naturalispet_favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('naturalispet_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some((ing) =>
          ing.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        recipe.instructions.toLowerCase().includes(searchQuery.toLowerCase());

      // Pet type filter
      const matchesPetType =
        petTypeFilter === 'all' ||
        recipe.petType === petTypeFilter ||
        recipe.petType === 'both';

      // Category filter
      const matchesCategory =
        categoryFilter === 'all' || recipe.category === categoryFilter;

      // Favorites filter
      const matchesFavorites =
        !showFavoritesOnly || favorites.includes(recipe.id);

      return (
        matchesSearch && matchesPetType && matchesCategory && matchesFavorites
      );
    });
  }, [searchQuery, petTypeFilter, categoryFilter, favorites, showFavoritesOnly]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      <Header />

      <div className="max-w-md mx-auto px-4 py-4">
        {/* Navigation Tabs - Mobile First */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          <button
            onClick={() => setViewMode('intro')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm whitespace-nowrap flex-shrink-0 ${
              viewMode === 'intro'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            <Info className="w-4 h-4" />
            Introdução
          </button>
          <button
            onClick={() => setViewMode('recipes')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm whitespace-nowrap flex-shrink-0 ${
              viewMode === 'recipes'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            <Book className="w-4 h-4" />
            Receitas ({recipes.length})
          </button>
          <button
            onClick={() => setViewMode('safety')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm whitespace-nowrap flex-shrink-0 ${
              viewMode === 'safety'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            <Info className="w-4 h-4" />
            Proibidos
          </button>
        </div>

        {/* Intro View */}
        {viewMode === 'intro' && <IntroSection />}

        {/* Safety View */}
        {viewMode === 'safety' && <SafetySection />}

        {/* Recipes View */}
        {viewMode === 'recipes' && (
          <>
            {/* Search and Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-4 border border-gray-200">
              <div className="mb-4">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>

              <FilterBar
                petType={petTypeFilter}
                category={categoryFilter}
                onPetTypeChange={setPetTypeFilter}
                onCategoryChange={setCategoryFilter}
              />

              {favorites.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className={`px-4 py-3 rounded-xl transition-all flex items-center gap-2 text-sm w-full justify-center ${
                      showFavoritesOnly
                        ? 'bg-red-500 text-white shadow-md'
                        : 'bg-gray-50 text-gray-700 border-2 border-gray-200'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        showFavoritesOnly ? 'fill-white' : ''
                      }`}
                    />
                    Meus Favoritos ({favorites.length})
                  </button>
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-3 px-1">
              <p className="text-gray-600 text-sm">
                {filteredRecipes.length === 0 ? (
                  'Nenhuma receita encontrada'
                ) : filteredRecipes.length === 1 ? (
                  '1 receita encontrada'
                ) : (
                  `${filteredRecipes.length} receitas encontradas`
                )}
              </p>
            </div>

            {/* Recipe Grid - Mobile: 1 column */}
            <div className="grid grid-cols-1 gap-4">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={setSelectedRecipe}
                />
              ))}
            </div>

            {filteredRecipes.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4 text-sm">
                  Nenhuma receita corresponde aos filtros selecionados.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setPetTypeFilter('all');
                    setCategoryFilter('all');
                    setShowFavoritesOnly(false);
                  }}
                  className="px-6 py-3 bg-emerald-600 text-white rounded-xl shadow-md active:scale-95 transition-transform"
                >
                  Limpar Filtros
                </button>
              </div>
            )}
          </>
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 mb-2 text-sm leading-relaxed">
            Lembre-se: cada biscoito assado e cada refeição preparada é uma
            extensão do seu carinho.
          </p>
          <p className="text-gray-500 text-xs">
            É a prova de que o bem-estar deles é a sua prioridade. ❤️
          </p>
        </div>
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isFavorite={favorites.includes(selectedRecipe.id)}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {/* PWA Install Prompt */}
      <InstallPrompt />
    </div>
  );
}
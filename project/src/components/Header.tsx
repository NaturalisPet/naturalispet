import { PawPrint } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white py-4 px-4 shadow-lg">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-center gap-3">
          <PawPrint className="w-8 h-8" />
          <div className="text-center">
            <h1 className="text-2xl">NaturalisPet</h1>
            <p className="text-emerald-50 text-xs">50 Receitas para seu Pet</p>
          </div>
        </div>
      </div>
    </header>
  );
}
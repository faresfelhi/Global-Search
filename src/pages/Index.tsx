import { GlobalSearch } from '@/components/GlobalSearch';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
      {/* Hero Section */}
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <h1 className="mb-6 text-5xl md:text-6xl font-bold tracking-tight">
            Overcross Global Search
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Finde deine nächste Reise mit unserer intelligenten Suchfunktion. 
            Entdecke Motorradreisen, Offroad-Abenteuer und unvergessliche Destinationen.
          </p>
          
          <div className="mb-12">
            <GlobalSearch />
          </div>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl mb-4">🏍️</div>
              <h3 className="text-lg font-semibold mb-2">Motorradreisen</h3>
              <p className="text-blue-100 text-sm">
                Entdecke aufregende Motorradtouren durch spektakuläre Landschaften
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl mb-4">🏔️</div>
              <h3 className="text-lg font-semibold mb-2">Offroad Abenteuer</h3>
              <p className="text-blue-100 text-sm">
                Erlebe unvergessliche Offroad-Expeditionen abseits der Straßen
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl mb-4">🗺️</div>
              <h3 className="text-lg font-semibold mb-2">Reiseziele</h3>
              <p className="text-blue-100 text-sm">
                Finde die perfekten Destinationen für dein nächstes Abenteuer
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Instructions Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Vanilla JavaScript Version
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <p className="text-gray-700 mb-4">
              Die vollständige HTML/CSS/JavaScript Implementierung finden Sie in:
            </p>
            <code className="bg-white px-3 py-1 rounded border text-sm font-mono">
              public/global-search.html
            </code>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Features</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Debounced search (350ms)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Category filtering
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Loading & error states
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Keyboard shortcuts (Esc, Enter)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Mobile responsive (fullscreen)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  Image fallbacks
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">API Integration</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  Overcross API endpoint
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  Tours & locations results
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  Rating display for tours
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  Error handling & retry
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  Clean, modern UI
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

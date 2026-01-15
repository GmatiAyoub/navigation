import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Tableaudebord from './tableaudebord';
import Gestiondescommandes from './gestiondescommandes';
import Statistique from './statistique';
import Gestiondeprix from './gestiondeprix';
import Rapports from './rapports';
import Parametre from './parametre';
import Entete from './components/entete';
import Navigation from './components/navigation';

import './index.css';

function App() {
  const [navExpanded, setNavExpanded] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation onToggle={setNavExpanded} />
        
        <div className={navExpanded ? "ml-64" : "ml-20"}>
          <Entete />
          
          <main className="py-6 px-6 transition-all duration-300">
            <Routes>
              <Route path="/" element={<Tableaudebord />} />
              <Route path="/gestiondescommandes" element={<Gestiondescommandes />} />
              <Route path="/statistique" element={<Statistique />} />
              <Route path="/gestiondeprix" element={<Gestiondeprix />} />
              <Route path="/rapports" element={<Rapports />} />
              <Route path="/parametre" element={<Parametre />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
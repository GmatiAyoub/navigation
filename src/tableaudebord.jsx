export default function Tableaudebord() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord</h1>
        <p className="text-gray-600">Bienvenue sur le tableau de bord de Logiciel Pro.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cards de statistiques */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">Vue d'ensemble</h3>
          <p className="text-gray-600 text-sm">
            Accédez rapidement à toutes les fonctionnalités principales depuis la navigation.
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">Navigation rentable</h3>
          <p className="text-gray-600 text-sm">
            Survolez la barre latérale pour voir les labels, ou cliquez sur la flèche pour la développer.
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">Accès rapide</h3>
          <p className="text-gray-600 text-sm">
            Toutes les sections sont accessibles en un clic depuis le menu latéral.
          </p>
        </div>
      </div>
    </div>
  );
}
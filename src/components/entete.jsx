import React from 'react';

export default function Entete() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              Logiciel Pro - Dashboard
            </h1>
            <p className="text-sm text-gray-500">
              Gestion commerciale complète
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <span className="text-gray-600">🔔</span>
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold">U</span>
              </div>
              <span className="text-gray-700 font-medium hidden md:inline">
                Utilisateur
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
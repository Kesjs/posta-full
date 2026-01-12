import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Importation des styles globaux
import './index.css';

// Vérification que le fichier CSS est bien chargé
console.log('Chargement des styles...');

// Création de la racine de l'application
const container = document.getElementById('root');
if (!container) throw new Error('Échec de la recherche de l\'élément root');

const root = createRoot(container);

// Rendu de l'application
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

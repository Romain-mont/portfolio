export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  metrics?: {
    accuracy?: string
    performance?: string
    stars?: number
  }
}

export const projects: Project[] = [
  {
    id: 'gonesbot',
    title: 'GonesBot - Chatbot RAG OL',
    description: 'Assistant IA expert de l\'Olympique Lyonnais utilisant un système RAG (Retrieval-Augmented Generation) avec ChromaDB et Google Gemini pour répondre aux questions sur l\'OL.',
    technologies: ['Python', 'ChromaDB', 'Google Gemini', 'LangChain', 'Streamlit'],
    githubUrl: 'https://github.com/Romain-mont/GonesBot',
    metrics: {
      stars: 1,
      performance: 'RAG',
    },
  },
  {
    id: 'football-scouting',
    title: 'IA Scouting Footballistique',
    description: 'Système de recommandation intelligent utilisant l\'algorithme KNN pour trouver des joueurs similaires en analysant les statistiques de 2000+ joueurs des 5 grandes ligues européennes.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'PCA', 'Matplotlib'],
    githubUrl: 'https://github.com/Romain-mont/Intelligence-Artificielle-pour-le-Scouting-Footballistique',
    metrics: {
      performance: '2000+ joueurs',
    },
  },
  {
    id: 'tennis-prediction',
    title: 'Prédiction Matchs Tennis ATP',
    description: 'Modèles de Machine Learning (Régression Logistique & Random Forest) pour prédire les résultats des matchs ATP 2024 avec analyse des facteurs de victoire.',
    technologies: ['Python', 'Scikit-learn', 'SQLite', 'NumPy', 'Pandas'],
    githubUrl: 'https://github.com/Romain-mont/Analyse-et-Pr-diction-des-Matchs-de-Tennis-ATP-2024',
    metrics: {
      performance: 'LR vs RF',
    },
  },
  {
    id: 'senior-love',
    title: 'Senior Love - App Rencontre',
    description: 'Application de rencontre pour seniors avec interface moderne et fonctionnalités de matching.',
    technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/Romain-mont/Senior-Love',
    metrics: {
      stars: 1,
    },
  },

  {
    id: 'pokedex',
    title: 'Pokédex Interactif',
    description: 'Application web interactive pour explorer et découvrir les Pokémon avec API intégrée.',
    technologies: ['JavaScript', 'React', 'API REST', 'CSS'],
    githubUrl: 'https://github.com/Romain-mont/Pokedex',
  },
]

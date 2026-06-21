export type Language = 'pt' | 'en' | 'es' | 'it' | 'fr' | 'de'

export type Trail = 'html' | 'css' | 'flexbox' | 'javascript'

export interface LocalizedString {
  pt: string
  en: string
  es: string
  it: string
  fr: string
  de: string
}

export interface Exercise {
  id: string
  trail: Trail
  order: number
  title: LocalizedString
  theory: LocalizedString
  instructions: LocalizedString
  starter: string       // initial code shown in the editor — not localized
  solution: string      // correct solution (never shown to the user) — not localized
  tests: string[]       // DOM/window assertions run after the code executes — not localized
}

export interface UserProgress {
  completedExercises: string[]
  language: Language
}

export interface TrailInfo {
  id: Trail
  title: LocalizedString
  description: LocalizedString
  color: string
  emoji: string
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
  fr: 'Français',
  de: 'Deutsch'
}

export const TRAILS: TrailInfo[] = [
  {
    id: 'html',
    title: {
      pt: 'HTML', en: 'HTML', es: 'HTML',
      it: 'HTML', fr: 'HTML', de: 'HTML'
    },
    description: {
      pt: 'Estrutura, semântica e os fundamentos da web.',
      en: 'Structure, semantics and the fundamentals of the web.',
      es: 'Estructura, semántica y los fundamentos de la web.',
      it: 'Struttura, semantica e i fondamenti del web.',
      fr: 'Structure, sémantique et les fondamentaux du web.',
      de: 'Struktur, Semantik und die Grundlagen des Web.'
    },
    color: '#f59e0b',
    emoji: '🟡'
  },
  {
    id: 'css',
    title: {
      pt: 'CSS', en: 'CSS', es: 'CSS',
      it: 'CSS', fr: 'CSS', de: 'CSS'
    },
    description: {
      pt: 'Seletores, cascata, box model e estilização.',
      en: 'Selectors, cascade, box model and styling.',
      es: 'Selectores, cascada, box model y estilos.',
      it: 'Selettori, cascata, box model e stili.',
      fr: 'Sélecteurs, cascade, box model et mise en forme.',
      de: 'Selektoren, Kaskade, Box-Modell und Styling.'
    },
    color: '#3b82f6',
    emoji: '🔵'
  },
  {
    id: 'flexbox',
    title: {
      pt: 'Flexbox & Grid', en: 'Flexbox & Grid', es: 'Flexbox & Grid',
      it: 'Flexbox & Grid', fr: 'Flexbox & Grid', de: 'Flexbox & Grid'
    },
    description: {
      pt: 'Layouts modernos com Flexbox e CSS Grid.',
      en: 'Modern layouts with Flexbox and CSS Grid.',
      es: 'Layouts modernos con Flexbox y CSS Grid.',
      it: 'Layout moderni con Flexbox e CSS Grid.',
      fr: 'Mises en page modernes avec Flexbox et CSS Grid.',
      de: 'Moderne Layouts mit Flexbox und CSS Grid.'
    },
    color: '#a855f7',
    emoji: '🟣'
  },
  {
    id: 'javascript',
    title: {
      pt: 'JavaScript', en: 'JavaScript', es: 'JavaScript',
      it: 'JavaScript', fr: 'JavaScript', de: 'JavaScript'
    },
    description: {
      pt: 'Do básico ao avançado: variáveis, funções, objetos, closures e muito mais.',
      en: 'From basics to advanced: variables, functions, objects, closures and more.',
      es: 'De lo básico a lo avanzado: variables, funciones, objetos, closures y más.',
      it: 'Dal base all\'avanzato: variabili, funzioni, oggetti, closure e altro.',
      fr: 'Du basique à l\'avancé : variables, fonctions, objets, closures et plus.',
      de: 'Von Grundlagen bis Fortgeschritten: Variablen, Funktionen, Objekte, Closures und mehr.'
    },
    color: '#eab308',
    emoji: '⚡'
  }
]

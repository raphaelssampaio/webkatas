import { useMemo } from 'react'
import { Language } from './types'

export interface UIStrings {
  appName: string
  tagline: string
  start: string
  run: string
  running: string
  showSolution: string
  nextExercise: string
  prevExercise: string
  continueWhere: string
  allPassed: string
  testsFailed: string
  exercises: string
  progress: string
  supportProject: string
  buyMeCoffee: string
  backToTrails: string
  backToDashboard: string
  theory: string
  instructions: string
  testResults: string
  runToSeeResults: string
  testTimeout: string
}

export const UI_STRINGS: Record<Language, UIStrings> = {
  pt: {
    appName: 'WebKatas',
    tagline: 'Aprenda HTML, CSS, Flexbox e JavaScript praticando exercícios direto no navegador.',
    start: 'Começar',
    run: 'Executar',
    running: 'Executando...',
    showSolution: 'Ver solução',
    nextExercise: 'Próximo',
    prevExercise: 'Anterior',
    continueWhere: 'Continuar de onde parei',
    allPassed: 'Todos os testes passaram!',
    testsFailed: 'Alguns testes falharam.',
    exercises: 'exercícios',
    progress: 'Progresso',
    supportProject: 'Apoie o projeto',
    buyMeCoffee: 'Me pague um café ☕',
    backToTrails: 'Voltar às trilhas',
    backToDashboard: 'Voltar ao progresso',
    theory: 'Teoria',
    instructions: 'Instruções',
    testResults: 'Resultados dos testes',
    runToSeeResults: 'Clique em "Executar" para ver os resultados.',
    testTimeout: 'A execução dos testes expirou.'
  },
  en: {
    appName: 'WebKatas',
    tagline: 'Learn HTML, CSS, Flexbox and JavaScript by practicing exercises right in your browser.',
    start: 'Start',
    run: 'Run',
    running: 'Running...',
    showSolution: 'Show solution',
    nextExercise: 'Next',
    prevExercise: 'Previous',
    continueWhere: 'Continue where I left off',
    allPassed: 'All tests passed!',
    testsFailed: 'Some tests failed.',
    exercises: 'exercises',
    progress: 'Progress',
    supportProject: 'Support this project',
    buyMeCoffee: 'Buy me a coffee ☕',
    backToTrails: 'Back to trails',
    backToDashboard: 'Back to dashboard',
    theory: 'Theory',
    instructions: 'Instructions',
    testResults: 'Test results',
    runToSeeResults: 'Click "Run" to see the results.',
    testTimeout: 'Test execution timed out.'
  },
  es: {
    appName: 'WebKatas',
    tagline: 'Aprende HTML, CSS, Flexbox y JavaScript practicando ejercicios directo en tu navegador.',
    start: 'Comenzar',
    run: 'Ejecutar',
    running: 'Ejecutando...',
    showSolution: 'Ver solución',
    nextExercise: 'Siguiente',
    prevExercise: 'Anterior',
    continueWhere: 'Continuar donde lo dejé',
    allPassed: '¡Todas las pruebas pasaron!',
    testsFailed: 'Algunas pruebas fallaron.',
    exercises: 'ejercicios',
    progress: 'Progreso',
    supportProject: 'Apoya el proyecto',
    buyMeCoffee: 'Cómprame un café ☕',
    backToTrails: 'Volver a las rutas',
    backToDashboard: 'Volver al progreso',
    theory: 'Teoría',
    instructions: 'Instrucciones',
    testResults: 'Resultados de las pruebas',
    runToSeeResults: 'Haz clic en "Ejecutar" para ver los resultados.',
    testTimeout: 'La ejecución de las pruebas expiró.'
  },
  it: {
    appName: 'WebKatas',
    tagline: 'Impara HTML, CSS, Flexbox e JavaScript esercitandoti direttamente nel browser.',
    start: 'Inizia',
    run: 'Esegui',
    running: 'Esecuzione...',
    showSolution: 'Mostra soluzione',
    nextExercise: 'Prossimo',
    prevExercise: 'Precedente',
    continueWhere: 'Continua da dove ero rimasto',
    allPassed: 'Tutti i test superati!',
    testsFailed: 'Alcuni test falliti.',
    exercises: 'esercizi',
    progress: 'Progresso',
    supportProject: 'Sostieni il progetto',
    buyMeCoffee: 'Offrimi un caffè ☕',
    backToTrails: 'Torna ai percorsi',
    backToDashboard: 'Torna ai progressi',
    theory: 'Teoria',
    instructions: 'Istruzioni',
    testResults: 'Risultati dei test',
    runToSeeResults: 'Clicca su "Esegui" per vedere i risultati.',
    testTimeout: "L'esecuzione dei test è scaduta."
  },
  fr: {
    appName: 'WebKatas',
    tagline: 'Apprenez HTML, CSS, Flexbox et JavaScript en pratiquant des exercices directement dans le navigateur.',
    start: 'Commencer',
    run: 'Exécuter',
    running: 'Exécution...',
    showSolution: 'Voir la solution',
    nextExercise: 'Suivant',
    prevExercise: 'Précédent',
    continueWhere: "Continuer où j'en étais",
    allPassed: 'Tous les tests réussis!',
    testsFailed: 'Certains tests ont échoué.',
    exercises: 'exercices',
    progress: 'Progrès',
    supportProject: 'Soutenir le projet',
    buyMeCoffee: 'Offrez-moi un café ☕',
    backToTrails: 'Retour aux parcours',
    backToDashboard: 'Retour à la progression',
    theory: 'Théorie',
    instructions: 'Instructions',
    testResults: 'Résultats des tests',
    runToSeeResults: 'Cliquez sur "Exécuter" pour voir les résultats.',
    testTimeout: "L'exécution des tests a expiré."
  },
  de: {
    appName: 'WebKatas',
    tagline: 'Lerne HTML, CSS, Flexbox und JavaScript, indem du Übungen direkt im Browser löst.',
    start: 'Starten',
    run: 'Ausführen',
    running: 'Wird ausgeführt...',
    showSolution: 'Lösung anzeigen',
    nextExercise: 'Weiter',
    prevExercise: 'Zurück',
    continueWhere: 'Weitermachen wo ich aufgehört habe',
    allPassed: 'Alle Tests bestanden!',
    testsFailed: 'Einige Tests fehlgeschlagen.',
    exercises: 'Übungen',
    progress: 'Fortschritt',
    supportProject: 'Projekt unterstützen',
    buyMeCoffee: 'Kauf mir einen Kaffee ☕',
    backToTrails: 'Zurück zu den Pfaden',
    backToDashboard: 'Zurück zum Fortschritt',
    theory: 'Theorie',
    instructions: 'Anweisungen',
    testResults: 'Testergebnisse',
    runToSeeResults: 'Klicke auf "Ausführen", um die Ergebnisse zu sehen.',
    testTimeout: 'Die Testausführung ist abgelaufen.'
  }
}

export function useI18n(language: Language): UIStrings {
  return useMemo(() => UI_STRINGS[language], [language])
}

export function t(language: Language, key: keyof UIStrings): string {
  return UI_STRINGS[language][key]
}

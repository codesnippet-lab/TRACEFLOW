import { ALGORITHM_METADATA } from './algorithmMetadata';
import { JAVA_EXAMPLES } from './javaExamples';
import { COMPLEXITY_DESCRIPTIONS } from '../utils/complexity';

export interface SearchItem {
  id: string;
  title: string;
  category: 'Algorithm' | 'Data Structure' | 'Java Example' | 'Complexity' | 'Tool';
  description: string;
  route: string;
  keywords: string[];
}

export const SEARCH_INDEX: SearchItem[] = [
  ...ALGORITHM_METADATA.map((m) => ({
    id: `meta-${m.id}`,
    title: m.name,
    category: (m.category === 'data-structure' ? 'Data Structure' : 'Algorithm') as SearchItem['category'],
    description: `${m.shortDesc} · ${m.timeAverage}`,
    route: m.route,
    keywords: [m.category, m.timeAverage, m.timeBest, m.timeWorst, m.space, m.complexityClass],
  })),
  ...JAVA_EXAMPLES.map((ex) => ({
    id: `java-${ex.id}`,
    title: `${ex.title} (Java)`,
    category: 'Java Example' as const,
    description: `${ex.category} · ${ex.complexity}`,
    route: `/playground?example=${ex.id}`,
    keywords: ['java', 'code', 'playground', ex.category.toLowerCase()],
  })),
  ...Object.entries(COMPLEXITY_DESCRIPTIONS).map(([notation, info]) => ({
    id: `big-o-${notation}`,
    title: `${notation} — ${info.label} Time`,
    category: 'Complexity' as const,
    description: info.summary,
    route: `/complexity?highlight=${encodeURIComponent(notation)}`,
    keywords: ['big o', 'complexity', info.label.toLowerCase(), notation.toLowerCase()],
  })),
  {
    id: 'tool-compare',
    title: 'Compare Algorithms',
    category: 'Tool',
    description: 'Run sorting algorithms side by side on the exact same input array.',
    route: '/compare',
    keywords: ['benchmark', 'side by side', 'swaps', 'comparisons'],
  },
  {
    id: 'tool-challenges',
    title: 'Daily Coding Challenge',
    category: 'Tool',
    description: 'Solve curated Java algorithm questions with hints and walkthroughs.',
    route: '/challenges',
    keywords: ['quiz', 'practice', 'daily', 'problem'],
  },
];

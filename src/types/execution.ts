export type SortOrder = 'asc' | 'desc';

export type SortingAlgorithmId = 'bubble' | 'selection' | 'insertion' | 'merge';
export type SearchingAlgorithmId = 'linear' | 'binary';
export type RecursionAlgorithmId = 'factorial' | 'fibonacci' | 'sumNatural';
export type DataStructureId = 'array' | 'linkedList' | 'stack' | 'queue' | 'tree';

export interface ExecutionStats {
  comparisons: number;
  swaps: number;
  accesses: number;
}

export interface SortingSnapshot {
  step: number;
  array: number[];
  comparing: number[];
  swapping: number[];
  active: number[];
  sorted: number[];
  mergeRange?: [number, number];
  line: number; // 1-indexed line in Java code
  variables: Record<string, string | number | boolean | null>;
  explanation: string;
  whyLine: string;
  stats: ExecutionStats;
  phase: 'init' | 'compare' | 'swap' | 'write' | 'sorted' | 'complete';
}

export interface SearchingSnapshot {
  step: number;
  array: number[];
  target: number;
  currentIndex: number | null;
  left: number;
  right: number;
  mid: number | null;
  eliminated: number[];
  foundIndex: number | null;
  line: number;
  variables: Record<string, string | number | boolean | null>;
  explanation: string;
  whyLine: string;
  stats: ExecutionStats;
  phase: 'init' | 'check' | 'narrow' | 'found' | 'notFound';
}

export interface CallTreeNode {
  id: string;
  parentId: string | null;
  label: string;
  param: number;
  depth: number;
  status: 'active' | 'waiting' | 'base' | 'returned';
  returnValue: number | null;
}

export interface CallStackFrame {
  id: string;
  label: string;
  param: number;
  depth: number;
  status: 'active' | 'waiting' | 'base' | 'returned';
  returnValue: number | null;
  note?: string;
}

export interface RecursionSnapshot {
  step: number;
  phase: 'CALL' | 'BASE CASE' | 'RETURN' | 'COMPLETE';
  callStack: CallStackFrame[];
  treeNodes: CallTreeNode[];
  activeNodeId: string | null;
  line: number;
  variables: Record<string, string | number | boolean | null>;
  explanation: string;
  whyLine: string;
  finalResult: number | null;
  totalCalls: number;
  maxDepth: number;
}

export interface AlgorithmMetadata {
  id: string;
  name: string;
  category: 'sorting' | 'searching' | 'recursion' | 'data-structure';
  shortDesc: string;
  description: string;
  route: string;
  timeBest: string;
  timeAverage: string;
  timeWorst: string;
  space: string;
  complexityClass: 'O(1)' | 'O(log n)' | 'O(n)' | 'O(n log n)' | 'O(n²)' | 'O(2ⁿ)';
  stable?: string;
  keyTakeaway: string;
  stepsOverview: string[];
}

export interface LearningSession {
  id: string;
  moduleId: string;
  moduleName: string;
  category: 'sorting' | 'searching' | 'recursion' | 'data-structure';
  route: string;
  timestamp: string;
  completed: boolean;
  inputSummary: string;
}

export interface ProgressData {
  exploredModules: string[];
  completedModules: string[];
  sessions: LearningSession[];
  recentSearches: string[];
  solvedChallenges: string[];
  defaultSpeed: number;
}


export interface Point {
  x: number;
  y: number;
}

export interface Node {
  id: number;
  x: number;
  y: number;
}

export interface Edge {
  id: string;
  from: number;
  to: number;
}

export interface Level {
  id: number;
  name: string;
  nodes: Node[];
  edges: Edge[];
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
}

export interface GameState {
  currentLevelIndex: number;
  visitedEdges: string[];
  currentNodeId: number | null;
  history: number[]; // Sequence of node IDs visited
  status: 'playing' | 'won' | 'menu';
}

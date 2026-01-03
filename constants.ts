
import { Level } from './types';

export const getEdgeId = (a: number, b: number) => [a, b].sort((x, y) => x - y).join('-');

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "기본 삼각형",
    difficulty: 'Easy',
    nodes: [
      { id: 0, x: 200, y: 100 },
      { id: 1, x: 100, y: 300 },
      { id: 2, x: 300, y: 300 },
    ],
    edges: [
      { id: '0-1', from: 0, to: 1 },
      { id: '1-2', from: 1, to: 2 },
      { id: '0-2', from: 0, to: 2 },
    ]
  },
  {
    id: 2,
    name: "신비한 사각형",
    difficulty: 'Easy',
    nodes: [
      { id: 0, x: 100, y: 100 },
      { id: 1, x: 300, y: 100 },
      { id: 2, x: 300, y: 300 },
      { id: 3, x: 100, y: 300 },
    ],
    edges: [
      { id: '0-1', from: 0, to: 1 },
      { id: '1-2', from: 1, to: 2 },
      { id: '2-3', from: 2, to: 3 },
      { id: '0-3', from: 0, to: 3 },
      { id: '0-2', from: 0, to: 2 },
    ]
  },
  {
    id: 3,
    name: "꿈의 우리 집",
    difficulty: 'Medium',
    nodes: [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 100, y: 150 },
      { id: 2, x: 300, y: 150 },
      { id: 3, x: 100, y: 350 },
      { id: 4, x: 300, y: 350 },
    ],
    edges: [
      { id: '0-1', from: 0, to: 1 },
      { id: '0-2', from: 0, to: 2 },
      { id: '1-2', from: 1, to: 2 },
      { id: '1-3', from: 1, to: 3 },
      { id: '2-4', from: 2, to: 4 },
      { id: '3-4', from: 3, to: 4 },
      { id: '1-4', from: 1, to: 4 },
      { id: '2-3', from: 2, to: 3 },
    ]
  },
  {
    id: 4,
    name: "반짝이는 황금 별",
    difficulty: 'Medium',
    nodes: [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 240, y: 160 },
      { id: 2, x: 350, y: 160 },
      { id: 3, x: 260, y: 230 },
      { id: 4, x: 300, y: 340 },
      { id: 5, x: 200, y: 280 },
      { id: 6, x: 100, y: 340 },
      { id: 7, x: 140, y: 230 },
      { id: 8, x: 50, y: 160 },
      { id: 9, x: 160, y: 160 },
    ],
    edges: [
      { id: '0-1', from: 0, to: 1 }, { id: '1-2', from: 1, to: 2 },
      { id: '2-3', from: 2, to: 3 }, { id: '3-4', from: 3, to: 4 },
      { id: '4-5', from: 4, to: 5 }, { id: '5-6', from: 5, to: 6 },
      { id: '6-7', from: 6, to: 7 }, { id: '7-8', from: 7, to: 8 },
      { id: '8-9', from: 8, to: 9 }, { id: '0-9', from: 0, to: 9 },
    ]
  },
  {
    id: 5,
    name: "다이아몬드 금고",
    difficulty: 'Hard',
    nodes: [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 100, y: 200 },
      { id: 2, x: 300, y: 200 },
      { id: 3, x: 200, y: 350 },
      { id: 4, x: 200, y: 200 },
    ],
    edges: [
      { id: '0-1', from: 0, to: 1 }, { id: '0-2', from: 0, to: 2 },
      { id: '1-4', from: 1, to: 4 }, { id: '2-4', from: 2, to: 4 },
      { id: '1-3', from: 1, to: 3 }, { id: '2-3', from: 2, to: 3 },
      { id: '3-4', from: 3, to: 4 }, { id: '0-4', from: 0, to: 4 },
    ]
  }
];

export const DIFFICULTY_LABELS = {
  'Easy': '쉬움',
  'Medium': '보통',
  'Hard': '어려움',
  'Expert': '최고난도'
};

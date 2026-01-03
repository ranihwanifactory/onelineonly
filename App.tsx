
import React, { useState, useEffect } from 'react';
import { LEVELS, getEdgeId, DIFFICULTY_LABELS } from './constants';
import { GameState } from './types';
import NodeView from './components/NodeView';
import EdgeView from './components/EdgeView';
import { getAIHint } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevelIndex: 0,
    visitedEdges: [],
    currentNodeId: null,
    history: [],
    status: 'menu',
  });

  const [aiHint, setAiHint] = useState<string | null>(null);
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);

  const currentLevel = LEVELS[gameState.currentLevelIndex];

  const startLevel = (index: number) => {
    setGameState({
      currentLevelIndex: index,
      visitedEdges: [],
      currentNodeId: null,
      history: [],
      status: 'playing',
    });
    setAiHint(null);
    setShowWinModal(false);
  };

  const handleNodeSelect = (nodeId: number) => {
    if (gameState.status !== 'playing') return;

    if (gameState.currentNodeId === null) {
      setGameState(prev => ({
        ...prev,
        currentNodeId: nodeId,
        history: [nodeId],
      }));
      return;
    }

    const edgeId = getEdgeId(gameState.currentNodeId, nodeId);
    const edgeExists = currentLevel.edges.find(e => e.id === edgeId);
    const alreadyVisited = gameState.visitedEdges.includes(edgeId);

    if (edgeExists && !alreadyVisited) {
      const newVisitedEdges = [...gameState.visitedEdges, edgeId];
      const newHistory = [...gameState.history, nodeId];
      const isWon = newVisitedEdges.length === currentLevel.edges.length;

      setGameState(prev => ({
        ...prev,
        currentNodeId: nodeId,
        visitedEdges: newVisitedEdges,
        history: newHistory,
        status: isWon ? 'won' : 'playing',
      }));

      if (isWon) {
        setTimeout(() => setShowWinModal(true), 500);
      }
    }
  };

  const handleReset = () => {
    startLevel(gameState.currentLevelIndex);
  };

  const handleHint = async () => {
    if (isLoadingHint) return;
    setIsLoadingHint(true);
    const hint = await getAIHint(currentLevel, gameState.visitedEdges);
    setAiHint(hint);
    setIsLoadingHint(false);
    setTimeout(() => setAiHint(null), 8000);
  };

  const nextLevel = () => {
    const nextIndex = (gameState.currentLevelIndex + 1) % LEVELS.length;
    startLevel(nextIndex);
  };

  if (gameState.status === 'menu') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
        <div className="bounce-slow mb-6">
          <h1 className="text-6xl md:text-8xl font-magic font-bold drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)] text-center">
            한줄 매직 ✨
          </h1>
        </div>
        <p className="text-xl md:text-2xl mb-12 opacity-90 text-center font-medium bg-white/10 px-6 py-2 rounded-full backdrop-blur-sm">
          연필을 떼지 않고 도형을 완성해 보세요!
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl w-full">
          {LEVELS.map((level, idx) => (
            <button
              key={level.id}
              onClick={() => startLevel(idx)}
              className="group relative bg-white/20 hover:bg-white/40 backdrop-blur-md p-8 rounded-[32px] border-2 border-white/50 transition-all transform hover:scale-105 hover:rotate-2 shadow-xl"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">🎨</div>
              <div className="font-bold text-xl mb-1">{level.name}</div>
              <div className="text-xs font-bold bg-white/30 px-2 py-1 rounded-full inline-block uppercase tracking-wider">
                {DIFFICULTY_LABELS[level.difficulty]}
              </div>
              {idx < gameState.currentLevelIndex && (
                <div className="absolute top-4 right-4 text-2xl">✅</div>
              )}
            </button>
          ))}
        </div>
        
        <div className="mt-16 text-sm opacity-70 font-medium">꼬마 예술가들을 위해 사랑으로 만들었어요 🌈</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#F8FAFF] flex flex-col font-sans">
      {/* 상단바 */}
      <div className="p-6 flex justify-between items-center z-50">
        <button 
          onClick={() => setGameState(prev => ({ ...prev, status: 'menu' }))}
          className="bg-white px-6 py-3 rounded-2xl shadow-lg font-bold text-indigo-600 hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95"
        >
          ← 나가기
        </button>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-indigo-900 mb-1">{currentLevel.name}</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm font-bold px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full">
              {gameState.currentLevelIndex + 1}단계
            </span>
            <span className="text-sm font-bold px-4 py-1 bg-pink-100 text-pink-600 rounded-full">
              {DIFFICULTY_LABELS[currentLevel.difficulty]}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleReset}
            className="bg-white p-3 rounded-2xl shadow-lg hover:bg-indigo-50 transition-all hover:rotate-180 active:scale-90"
            title="다시 하기"
          >
            🔄
          </button>
          <button 
            onClick={handleHint}
            disabled={isLoadingHint}
            className={`bg-yellow-400 p-3 rounded-2xl shadow-lg hover:bg-yellow-300 transition-all ${isLoadingHint ? 'opacity-50 animate-bounce' : 'hover:scale-110'}`}
            title="힌트 보기"
          >
            💡
          </button>
        </div>
      </div>

      {/* 진행바 */}
      <div className="px-8 mb-6 z-50">
        <div className="relative w-full h-5 bg-indigo-50 rounded-full border-4 border-white shadow-inner overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-pink-400 via-rose-500 to-orange-400 transition-all duration-700 ease-out"
            style={{ width: `${(gameState.visitedEdges.length / currentLevel.edges.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2 px-1">
          <div className="text-sm font-bold text-indigo-300">진행도</div>
          <div className="text-sm font-black text-indigo-600">
            {gameState.visitedEdges.length} / {currentLevel.edges.length} 연결됨
          </div>
        </div>
      </div>

      {/* 게임판 */}
      <div className="flex-1 relative flex items-center justify-center p-4">
        <div 
          className="relative bg-white rounded-[60px] shadow-[0_20px_50px_rgba(79,70,229,0.15)] border-[12px] border-white overflow-hidden"
          style={{ width: '100%', maxWidth: '450px', aspectRatio: '4/5' }}
        >
          {/* 선들 */}
          {currentLevel.edges.map(edge => {
            const from = currentLevel.nodes.find(n => n.id === edge.from)!;
            const to = currentLevel.nodes.find(n => n.id === edge.to)!;
            return (
              <EdgeView 
                key={edge.id}
                fromNode={from}
                toNode={to}
                isVisited={gameState.visitedEdges.includes(edge.id)}
              />
            );
          })}

          {/* 점들 */}
          {currentLevel.nodes.map(node => (
            <NodeView 
              key={node.id}
              node={node}
              isActive={gameState.currentNodeId === node.id}
              isVisited={gameState.history.includes(node.id)}
              onSelect={handleNodeSelect}
            />
          ))}

          {/* 배경 장식 */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#4f46e5 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
        </div>
      </div>

      {/* AI 힌트 메시지 창 */}
      {aiHint && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-indigo-900 text-white px-8 py-6 rounded-[32px] shadow-2xl z-[100] animate-bounce-slow border-b-8 border-indigo-950">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🧚‍♂️</span>
            <div className="text-xs text-yellow-300 font-black uppercase tracking-widest">도우미 요정의 힌트</div>
          </div>
          <div className="text-lg font-bold leading-relaxed">{aiHint}</div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-indigo-900 rotate-45" />
        </div>
      )}

      {/* 승리 축하 모달 */}
      {showWinModal && (
        <div className="absolute inset-0 z-[200] flex items-center justify-center bg-indigo-900/40 backdrop-blur-md p-6">
          <div className="bg-white rounded-[50px] p-12 text-center shadow-[0_30px_60px_rgba(0,0,0,0.3)] transform transition-all max-w-md w-full border-b-[12px] border-indigo-100 animate-[bounce_1s_infinite]">
            <div className="text-9xl mb-6">🎉</div>
            <h3 className="text-5xl font-magic font-bold text-indigo-900 mb-3">참 잘했어요!</h3>
            <p className="text-indigo-600 text-xl font-bold mb-10">정말 멋진 실력이에요!<br/>다음 도전도 준비됐나요?</p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={nextLevel}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-2xl font-black py-6 rounded-[30px] shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 active:translate-y-0"
              >
                다음 단계로 🚀
              </button>
              <button 
                onClick={() => setGameState(prev => ({ ...prev, status: 'menu' }))}
                className="w-full bg-slate-100 text-slate-500 text-lg font-bold py-4 rounded-[25px] hover:bg-slate-200 transition-all"
              >
                메뉴로 돌아가기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 배경 데코레이션 */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-pink-300/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-300/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default App;

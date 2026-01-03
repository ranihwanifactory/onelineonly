
import React from 'react';
import { Node } from '../types';

interface NodeViewProps {
  node: Node;
  isActive: boolean;
  isVisited: boolean;
  onSelect: (id: number) => void;
}

const NodeView: React.FC<NodeViewProps> = ({ node, isActive, isVisited, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(node.id)}
      style={{
        left: `${node.x}px`,
        top: `${node.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
      className={`
        absolute w-10 h-10 rounded-full cursor-pointer flex items-center justify-center
        transition-all duration-300 z-20 border-4
        ${isActive ? 'bg-yellow-400 border-white scale-125 shadow-lg pulse-soft' : 
          isVisited ? 'bg-pink-400 border-white' : 'bg-white border-indigo-200 hover:border-indigo-400'}
      `}
    >
      <span className="text-xs font-bold text-indigo-900 opacity-20">{node.id}</span>
    </div>
  );
};

export default NodeView;

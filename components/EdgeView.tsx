
import React from 'react';
import { Node } from '../types';

interface EdgeViewProps {
  fromNode: Node;
  toNode: Node;
  isVisited: boolean;
}

const EdgeView: React.FC<EdgeViewProps> = ({ fromNode, toNode, isVisited }) => {
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return (
    <div
      style={{
        width: `${length}px`,
        left: `${fromNode.x}px`,
        top: `${fromNode.y}px`,
        transform: `rotate(${angle}deg)`,
        transformOrigin: '0 50%',
      }}
      className={`
        absolute h-3 rounded-full transition-all duration-500 z-10
        ${isVisited ? 'bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.6)]' : 'bg-indigo-100'}
      `}
    />
  );
};

export default EdgeView;

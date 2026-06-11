// llmNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [prompt, setPrompt] = useState(data?.prompt || 'Describe the output you want from this node.');

  const handles = [
    { type: 'target', position: Position.Left, id: 'system', style: { top: `${100/3}%` } },
    { type: 'target', position: Position.Left, id: 'prompt', style: { top: `${200/3}%` } },
    { type: 'source', position: Position.Right, id: 'response' }
  ];

  return (
    <BaseNode id={id} label="LLM" handles={handles}>
      <label>
        Prompt:
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="nodrag"
          style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
        />
      </label>
      <div style={{ color: '#94a3b8', fontSize: '12px' }}>
        Enter the text prompt or instructions for the language model here.
      </div>
    </BaseNode>
  );
}

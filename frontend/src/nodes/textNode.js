// textNode.js

import { useState, useRef, useEffect } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  // Parse variables from text
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    let match;
    const foundVariables = new Set();
    while ((match = regex.exec(currText)) !== null) {
      foundVariables.add(match[1]);
    }
    setVariables(Array.from(foundVariables));
  }, [currText]);

  // Trigger React Flow to update internals when variables change
  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  // Adjust textarea size dynamically
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      
      textareaRef.current.style.width = 'auto';
      const newWidth = Math.max(200, textareaRef.current.scrollWidth);
      textareaRef.current.style.width = `${newWidth}px`;
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const handles = [
    { type: 'source', position: Position.Right, id: 'output' },
    ...variables.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: v,
      // evenly distribute the handles
      style: { top: `${(i + 1) * 100 / (variables.length + 1)}%` }
    }))
  ];

  return (
    <BaseNode id={id} label="Text" handles={handles}>
      <label>
        Text:
        <textarea 
          ref={textareaRef}
          value={currText} 
          onChange={handleTextChange} 
          className="nodrag"
          style={{ 
            minWidth: '200px',
            minHeight: '40px',
            resize: 'none',
            overflow: 'hidden'
          }}
        />
      </label>
    </BaseNode>
  );
}

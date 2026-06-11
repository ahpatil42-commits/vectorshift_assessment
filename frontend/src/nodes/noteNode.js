// noteNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [noteText, setNoteText] = useState(data?.note || 'Add context or reminders for this step of the pipeline.');

  const handleNoteChange = (e) => {
    setNoteText(e.target.value);
  };

  return (
    <BaseNode id={id} label="Note" handles={[]}>
      <textarea 
        value={noteText} 
        onChange={handleNoteChange} 
        className="nodrag"
        style={{ 
          width: '100%',
          minHeight: '60px',
          resize: 'vertical',
        }}
      />
    </BaseNode>
  );
}

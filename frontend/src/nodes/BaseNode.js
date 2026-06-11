// BaseNode.js

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children, handles }) => {
  return (
    <div className="node-base">
      {handles?.map((handle, index) => (
        <Handle
          key={`${id}-handle-${handle.id}-${index}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style}
        />
      ))}
      <div className="node-header">
        <span>{label}</span>
      </div>
      <div className="node-content">
        {children}
      </div>
    </div>
  );
};

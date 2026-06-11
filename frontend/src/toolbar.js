// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container">
            <div className="toolbar-nodes">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='note' label='Note' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='timer' label='Timer' />
                <DraggableNode type='api' label='API Request' />
            </div>
        </div>
    );
};

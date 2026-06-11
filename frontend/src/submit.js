// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);

    const handleSubmit = async () => {
        try {
            const response = await fetch('/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges })
            });

            if (response.ok) {
                const data = await response.json();
                alert(`Pipeline analysis:\n• Nodes: ${data.num_nodes}\n• Edges: ${data.num_edges}\n• DAG: ${data.is_dag ? 'Yes' : 'No'}`);
            } else {
                alert(`Backend error: ${response.statusText}`);
            }
        } catch (error) {
            console.error('Submission failed:', error);
            alert('Unable to reach the backend. Please make sure the backend server is running.');
        }
    };

    return (
        <div className="submit-container">
            <button type="submit" className="submit-btn" onClick={handleSubmit}>Submit Pipeline</button>
        </div>
    );
}

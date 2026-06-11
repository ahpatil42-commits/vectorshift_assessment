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
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges })
            });

            if (response.ok) {
                const data = await response.json();
                alert(`Pipeline Analysis\n-----------------\nNumber of Nodes: ${data.num_nodes}\nNumber of Edges: ${data.num_edges}\nIs DAG: ${data.is_dag}`);
            } else {
                alert(`Error: ${response.statusText}`);
            }
        } catch (error) {
            console.error('Submission failed:', error);
            alert(`Error: Could not connect to backend`);
        }
    };

    return (
        <div className="submit-container">
            <button type="submit" className="submit-btn" onClick={handleSubmit}>Submit Pipeline</button>
        </div>
    );
}

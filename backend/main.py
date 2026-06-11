from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware to allow the frontend to make requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(data: dict = Body(...)):
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Calculate if graph is DAG (Directed Acyclic Graph)
    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adj_list and target in adj_list: # Check if both exist
            adj_list[source].append(target)
            
    visited = {}
    
    def has_cycle(node_id):
        if visited.get(node_id) == 'visiting':
            return True
        if visited.get(node_id) == 'visited':
            return False
            
        visited[node_id] = 'visiting'
        for neighbor in adj_list.get(node_id, []):
            if has_cycle(neighbor):
                return True
        visited[node_id] = 'visited'
        return False

    is_dag = True
    for node in nodes:
        if node['id'] not in visited:
            if has_cycle(node['id']):
                is_dag = False
                break
                
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }

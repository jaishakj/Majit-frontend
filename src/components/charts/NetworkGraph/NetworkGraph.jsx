import { useMemo } from "react";
import ReactFlow, { Background as FlowBackground, Controls } from "reactflow";
import "reactflow/dist/style.css";
import "./NetworkGraph.css";

/**
 * Lays nodes out on a simple circle (no positions come from the API) and
 * renders match strength as edge thickness, matching the mockup's node/link
 * relationship map — no scores or labels are shown on the edges themselves.
 */
export default function NetworkGraph({ graph }) {
  const { nodes, edges } = useMemo(() => buildFlowGraph(graph), [graph]);

  if (!graph || graph.nodes.length === 0) {
    return <p className="text-secondary network-graph-empty">Not enough matches yet to draw a network.</p>;
  }

  return (
    <div className="network-graph">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
      >
        <FlowBackground color="rgba(255,255,255,0.06)" gap={24} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}

function buildFlowGraph(graph) {
  if (!graph) return { nodes: [], edges: [] };

  const radius = Math.max(160, graph.nodes.length * 14);
  const nodes = graph.nodes.map((n, i) => {
    const angle = (2 * Math.PI * i) / graph.nodes.length;
    return {
      id: n.id,
      position: { x: radius * Math.cos(angle) + radius, y: radius * Math.sin(angle) + radius },
      data: { label: n.name },
      style: {
        background: n.gender === "female" ? "#ec4899" : "#a855f7",
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: 999,
        fontSize: 11,
        fontFamily: "Manrope, sans-serif",
        padding: "4px 10px",
      },
    };
  });

  const edges = graph.edges.map((e, i) => ({
    id: `edge-${i}`,
    source: e.source,
    target: e.target,
    style: { stroke: "#ec4899", strokeWidth: Math.max(1, e.weight * 4), opacity: 0.55 },
    animated: e.weight > 0.85,
  }));

  return { nodes, edges };
}

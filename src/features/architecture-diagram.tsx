'use client'

import { useRef, useState } from 'react'
import { Background, Controls, Handle, Position, ReactFlow, type Node, type Edge, type NodeProps } from '@xyflow/react'
import type { Project } from '@/content/projects'
import '@xyflow/react/dist/style.css'

type DiagramNode = Node<{ label: string }, 'step'>
function StepNode({ data }: NodeProps<DiagramNode>) {
  return <div className="flow-node"><Handle type="target" position={Position.Left}/>{data.label}<Handle type="source" position={Position.Right}/></div>
}
const nodeTypes = { step: StepNode }

export default function ArchitectureDiagram({ diagram }: { diagram: NonNullable<Project['diagram']> }) {
  const panel = useRef<HTMLDivElement>(null)
  const [selected, select] = useState(0)
  const [error, setError] = useState('')
  const nodes: DiagramNode[] = diagram.steps.map((step, index) => ({
    id: String(index), position: { x: index * 245, y: 0 }, data: { label: step.label }, type: 'step',
    selected: index === selected, ariaLabel: step.label,
  }))
  const edges: Edge[] = diagram.flows.map((label, index) => ({
    id: label, source: String(index), target: String(index + 1), label, labelStyle: { fill: 'var(--ink)' },
    labelBgStyle: { fill: 'var(--surface)' },
  }))

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await panel.current?.requestFullscreen()
      setError('')
    } catch { setError('Fullscreen is unavailable in this browser.') }
  }

  return <div ref={panel} className="diagram-panel">
    <p>Simplified diagram of the documented flow.</p>
    <button className="button secondary" type="button" onClick={fullscreen}>Toggle fullscreen</button>
    {error && <p role="status">{error}</p>}
    <div className="diagram-canvas" role="region" aria-label="Interactive architecture diagram">
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{padding: .2}}
        onNodeClick={(_, node) => select(Number(node.id))}
        onSelectionChange={({nodes}) => { if (nodes[0]) select(Number(nodes[0].id)) }}
        nodesDraggable={false} nodesConnectable={false} edgesFocusable={false} zoomOnScroll={false} minZoom={.25}>
        <Background color="#779184" gap={20} size={1}/><Controls showInteractive={false}/>
      </ReactFlow>
    </div>
    <p aria-live="polite"><strong>{diagram.steps[selected].label}</strong> · {diagram.steps[selected].detail}</p>
    <details><summary>Read the diagram as text</summary><ol>{diagram.steps.map((step, index) => <li key={step.label}>{step.label}. {step.detail} {diagram.flows[index] && 'Next: ' + diagram.flows[index] + '.'}</li>)}</ol></details>
  </div>
}

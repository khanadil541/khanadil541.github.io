'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, GripVertical, Package, SquareTerminal } from 'lucide-react'
import { LatencyChart } from '../latency-chart'
import type { FlowStep, ShowcasePreview } from './config'

function Flow({ steps, branches }: { steps: FlowStep[]; branches?: FlowStep[] }) {
  const [active, select] = useState(0)
  const [branch, setBranch] = useState(0)
  const sequence = branches ? [...steps.slice(0, -1), branches[branch]] : steps
  const [playing, setPlaying] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (active < steps.length - 1) select(active + 1)
      else setPlaying(false)
    }, 1150)
    return () => window.clearTimeout(timer)
  }, [active, playing, steps.length])
  return <>
    <p className="preview-caption">Conceptual visualization · Select a step or play the sequence.</p>
    {branches && <div className="filters" role="group" aria-label="Notification channel">
      {branches.map((channel, index) => <button key={channel.label} type="button" aria-pressed={branch === index} onClick={() => setBranch(index)}>{channel.label}</button>)}
    </div>}
    <ol className="preview-flow">{sequence.map((step, index) => <li key={step.label}>
      {index > 0 && <ArrowDown size={14} aria-hidden="true"/>}
      <button type="button" className="preview-step" aria-pressed={active === index} onClick={() => { setPlaying(false); select(index) }}>
        {active === index && <motion.span className="preview-step-highlight" layoutId={reduced ? undefined : 'flow-step'} transition={{ duration: reduced ? 0 : .18 }}/>}
        <span>{step.label}</span>
      </button>
    </li>)}</ol>
    <p className="preview-detail" role="status">{sequence[active].detail}</p>
    <button type="button" className="button secondary" onClick={() => {
      if (playing) setPlaying(false)
      else { select(0); setPlaying(true) }
    }}>{playing ? 'Pause flow' : 'Play flow'}</button>
  </>
}

const actionOptions = ['Send email', 'Wait one day', 'Update segment']
function Workflow() {
  const [trigger, setTrigger] = useState('Checkout started')
  const [actions, setActions] = useState(actionOptions.slice(0, 2))
  const [result, setResult] = useState('')
  function move(from: number, to: number) {
    if (!Number.isInteger(from) || from === to || from < 0 || to < 0 || from >= actions.length || to >= actions.length) return
    const next = [...actions]
    const [action] = next.splice(from, 1)
    next.splice(to, 0, action)
    setActions(next)
    setResult('')
  }
  return <>
    <p className="preview-caption">Independent demo · Configure the trigger and drag actions to change their order.</p>
    <label className="preview-field">Trigger<select value={trigger} onChange={event => { setTrigger(event.target.value); setResult('') }}>
      <option>Checkout started</option><option>Order placed</option><option>Customer joined</option>
    </select></label>
    <ol className="preview-list">{actions.map((action, index) => <li key={index} draggable
      onDragStart={event => { event.dataTransfer.setData('application/x-showcase-action', String(index)); event.dataTransfer.effectAllowed = 'move' }}
      onDragOver={event => { if (event.dataTransfer.types.includes('application/x-showcase-action')) event.preventDefault() }}
      onDrop={event => { event.preventDefault(); const source = event.dataTransfer.getData('application/x-showcase-action'); if (source) move(Number(source), index) }}>
      <div className="workflow-node"><GripVertical size={16} aria-hidden="true"/>
        <label className="sr-only" htmlFor={'workflow-action-' + index}>Action {index + 1}</label>
        <select id={'workflow-action-' + index} value={action} onChange={event => {
          setActions(actions.map((current, position) => position === index ? event.target.value : current))
          setResult('')
        }}>{actionOptions.map(option => <option key={option}>{option}</option>)}</select>
      </div>
      <div className="workflow-controls">
        <button type="button" className="button secondary" disabled={index === 0} aria-label={'Move action ' + (index + 1) + ' up'} onClick={() => move(index, index - 1)}>Move up</button>
        <button type="button" className="button secondary" disabled={index === actions.length - 1} aria-label={'Move action ' + (index + 1) + ' down'} onClick={() => move(index, index + 1)}>Move down</button>
      </div>
    </li>)}</ol>
    <div className="actions">
      <button className="button secondary" type="button" disabled={actions.length >= 4} onClick={() => { setActions([...actions, 'Update segment']); setResult('') }}>Add action</button>
      <button className="button secondary" type="button" onClick={() => setResult([trigger, ...actions].join(' → '))}>Run workflow</button>
    </div>
    <p className="preview-detail" role="status">{result}</p>
  </>
}

const catalog = [
  { name: 'Field Daypack', purpose: 'Travel', detail: '18 L · Water-resistant shell' },
  { name: 'Desk Bottle', purpose: 'Work', detail: '600 mL · Insulated steel' },
  { name: 'Trail Mug', purpose: 'Travel', detail: '350 mL · Locking lid' },
]
function Chat() {
  const [request, setRequest] = useState<typeof catalog[number]['purpose']>('')
  const [word, setWord] = useState(0)
  const [stopped, setStopped] = useState(false)
  const reduced = useReducedMotion()
  const message = request === 'Travel' ? 'Here are two compact options for a day trip.' : 'This insulated bottle fits into a compact desk setup.'
  const words = message.split(' ')
  const running = !!request && !stopped && !reduced && word < words.length
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setWord(value => value + 1), 90)
    return () => window.clearTimeout(timer)
  }, [running, word])
  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = String(new FormData(event.currentTarget).get('prompt'))
    setRequest(prompt)
    setStopped(false)
    setWord(0)
  }
  return <>
    <p className="preview-caption">Independent demo · Simulated streaming and a synthetic catalog.</p>
    <form className="preview-field" onSubmit={ask}>
      <label htmlFor="storefront-prompt">Shopping prompt</label>
      <select id="storefront-prompt" name="prompt"><option value="Travel">What should I pack for a day trip?</option><option value="Work">Find something for my desk.</option></select>
      <div className="actions">
        <button className="button secondary" type="submit">Send prompt</button>
        {running && <button type="button" className="button secondary" onClick={() => setStopped(true)}>Stop stream</button>}
      </div>
    </form>
    {request && <div className="preview-detail">
      <p aria-live={running ? 'off' : 'polite'}>{reduced ? message : words.slice(0, word).join(' ')} {stopped && '· Stream stopped'}</p>
      {!running && !stopped && <ul className="preview-list">{catalog.filter(product => product.purpose === request).map(product =>
        <li key={product.name}><Package size={17} aria-hidden="true"/><strong>{product.name}</strong><p>{product.detail}</p></li>
      )}</ul>}
    </div>}
  </>
}

const events = ['Page view', 'Product viewed', 'Checkout opened']
function Tracking() {
  const [queue, setQueue] = useState<string[]>([])
  const [processed, setProcessed] = useState<string[]>([])
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running || !queue.length) return
    const timer = window.setTimeout(() => {
      setProcessed(current => [...current.slice(-5), queue[0]])
      setQueue(current => current.slice(1))
    }, 650)
    return () => window.clearTimeout(timer)
  }, [running, queue])
  return <>
    <p className="preview-caption">Independent demo · Synthetic events queue until the SDK starts processing.</p>
    <div className="actions">{events.map(event => <button key={event} className="button secondary" type="button" disabled={queue.length >= 8} onClick={() => setQueue([...queue, event])}>{event}</button>)}</div>
    <div className="preview-detail" role="status"><SquareTerminal size={17} aria-hidden="true"/><strong>{queue.length} queued</strong><p>{queue.join(' → ') || 'Queue empty'}</p><strong>Processed</strong><p>{processed.join(' → ') || 'No events processed yet'}</p></div>
    <button type="button" className="button secondary" onClick={() => setRunning(!running)}>{running ? 'Pause processing' : 'Start processing'}</button>
  </>
}

export default function Preview({ config }: { config: ShowcasePreview }) {
  switch (config.kind) {
    case 'flow': return <Flow steps={config.steps} branches={config.branches}/>
    case 'chart': return <><p className="preview-caption">Verified measurements · Compare the execution paths.</p><LatencyChart/></>
    case 'workflow': return <Workflow/>
    case 'chat': return <Chat/>
    case 'tracking': return <Tracking/>
    case 'video': return <><video controls preload="metadata" src={config.src}><track kind="captions" srcLang="en" label="English" src={config.captions} default/></video><details><summary>Read transcript</summary><p>{config.transcript}</p></details></>
  }
}

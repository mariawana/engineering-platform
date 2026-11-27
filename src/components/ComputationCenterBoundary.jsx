import { Component } from 'react'
import ComputationCenter from './ComputationCenter'

export default class ComputationCenterBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Computation Center failed to render:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <section className="mx-auto max-w-3xl rounded-2xl border border-red-400/30 bg-red-400/5 p-6 text-slate-200">
          <h2 className="text-lg font-semibold text-red-300">Computation Center could not load</h2>
          <p className="mt-2 text-sm text-slate-300">A page error stopped this workspace from opening. The technical detail is shown below so it can be diagnosed.</p>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-black/30 p-3 text-xs text-red-200">{String(this.state.error?.message || this.state.error)}</pre>
          <button type="button" onClick={() => this.setState({ error: null })} className="mt-4 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">Try loading again</button>
        </section>
      )
    }
    return <ComputationCenter />
  }
}

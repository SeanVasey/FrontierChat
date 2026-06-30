import {enabledModels} from '@/lib/ai/model-registry';
export function ModelSelector(){return <div className="glass rounded-full px-3 py-2 text-xs"><select aria-label="Model selector" className="bg-transparent outline-none">{enabledModels().map(m=><option className="bg-slate-950" key={m.modelId}>{m.displayName} · {m.providerId}</option>)}</select></div>}

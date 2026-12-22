import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { money } from '../utils/format';

const types = [['cpu', 'Processor'], ['motherboard', 'Motherboard'], ['memory', 'Memory']];

export default function PCBuilder() {
  const [parts, setParts] = useState([]);
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('/pc-builder/parts').then(response => setParts(response.data.data))
      .catch(() => setError('Could not load components. Please try again.')).finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    const slugs = Object.values(selected).filter(Boolean);
    let active = true;
    setResult(null);
    if (!slugs.length) return;
    api.post('/pc-builder/check', { slugs }).then(response => {
      if (active) { setResult(response.data.data); setError(''); }
    }).catch(() => { if (active) setError('Could not check compatibility.'); });
    return () => { active = false; };
  }, [selected]);
  return <div className="container page">
    <div className="breadcrumb"><a href="/">Home</a> / PC Builder</div>
    <div className="page-heading"><span className="eyebrow">CONFIGURE YOUR BUILD</span><h1>PC Builder</h1></div>
    {error && <p className="notice">{error}</p>}
    {loading ? <p className="notice">Loading components…</p> : <div className="builder-grid">
      <div className="builder-parts">{types.map(([type, label]) => <label key={type}>{label}
        <select value={selected[type] || ''} onChange={event => setSelected(current => ({ ...current, [type]: event.target.value }))}>
          <option value="">Select {label.toLowerCase()}</option>
          {parts.filter(part => part.componentType === type).map(part => <option key={part.slug} value={part.slug}>{part.title} · {money(part.sellingPrice)}</option>)}
        </select>
      </label>)}</div>
      <div className="builder-summary"><h2>Build summary</h2><p>Selected parts</p><strong>{money(result?.total || 0)}</strong>
        {result && (result.issues.length ? <ul>{result.issues.map(issue => <li key={issue.message}>{issue.message} ({issue.left} / {issue.right})</li>)}</ul> : <p>Selected parts pass the configured compatibility rules.</p>)}
        <button className="outline-button" onClick={() => setSelected({})}>Clear build</button>
      </div>
    </div>}
  </div>;
}

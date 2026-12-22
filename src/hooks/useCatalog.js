import { useEffect, useState } from 'react';
import { getCatalog } from '../services/api';

export function useCatalog(path, query = '') {
  const [result, setResult] = useState({ data: null, loading: true, error: '' });
  useEffect(() => {
    let active = true;
    setResult({ data: null, loading: true, error: '' });
    getCatalog(path, Object.fromEntries(new URLSearchParams(query))).then(
      data => { if (active) setResult({ data, loading: false, error: '' }); },
      () => { if (active) setResult({ data: null, loading: false, error: 'Could not load the catalog. Please try again.' }); }
    );
    return () => { active = false; };
  }, [path, query]);
  return result;
}

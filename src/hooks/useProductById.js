import { useEffect, useState } from 'react';
import { fetchProductById } from '../api/client';

export default function useProductById(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const product = await fetchProductById(id);
      setData(product);
    } catch (e) {
      setError('Falha ao carregar produto.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  return { data, loading, error, reload: load };
}
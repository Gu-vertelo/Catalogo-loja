import { useEffect, useState } from 'react';
import { fetchProductsByCategory } from '../api/client';

export default function useProductsByCategory(category) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const products = await fetchProductsByCategory(category);
      setData(products);
    } catch (e) {
      setError('Falha ao carregar produtos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [category]);

  return { data, loading, error, reload: load };
}
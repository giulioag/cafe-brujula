import { useState, useEffect } from 'react';
import { menuAPI } from '../services/api';

export function useMenu(category = null) {
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    setLoading(true);
    menuAPI.getAll(category)
      .then(setItems)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  return { items, loading, error };
}

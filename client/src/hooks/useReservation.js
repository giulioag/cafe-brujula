import { useState } from 'react';
import { reservationAPI } from '../services/api';

export function useReservation() {
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [error, setError]     = useState(null);

  const submit = async (data) => {
    setStatus('loading');
    setError(null);
    try {
      await reservationAPI.create(data);
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  const reset = () => { setStatus('idle'); setError(null); };

  return { status, error, submit, reset };
}

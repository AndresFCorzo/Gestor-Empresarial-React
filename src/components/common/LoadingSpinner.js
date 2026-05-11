/**
 * Componente de carga con spinner animado
 */

import React from 'react';
import { Spinner } from 'react-bootstrap';

function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <div className="text-center py-5">
      <Spinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">{message}</span>
      </Spinner>
      <p className="mt-2 text-muted">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
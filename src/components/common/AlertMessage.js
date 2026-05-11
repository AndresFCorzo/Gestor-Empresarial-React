/**
 * Componente de alerta para mensajes de éxito/error
 */

import React from 'react';
import { Alert } from 'react-bootstrap';

function AlertMessage({ variant, message, onClose, show = true }) {
  if (!show || !message) return null;

  return (
    <Alert variant={variant} onClose={onClose} dismissible className="animate__animated animate__fadeIn">
      <Alert.Heading className="fs-6">
        {variant === 'success' ? '✓ Éxito' : variant === 'danger' ? '✗ Error' : 'ℹ Información'}
      </Alert.Heading>
      <p>{message}</p>
    </Alert>
  );
}

export default AlertMessage;
/**
 * Formulario para registrar/editar clientes
 * Incluye validaciones de campos
 * HU-01: Gestión de clientes
 */

import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Modal } from 'react-bootstrap';
import { FaSave, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { registrarCliente, actualizarCliente, buscarPorNit } from '../../services/clienteService';

// Validaciones
const validateNombre = (nombre) => {
  if (!nombre || nombre.trim().length < 3) {
    return 'El nombre debe tener al menos 3 caracteres';
  }
  if (nombre.trim().length > 100) {
    return 'El nombre no puede exceder 100 caracteres';
  }
  return null;
};

const validateNit = (nit, isEdit = false, originalNit = null) => {
  if (!nit) {
    return 'El NIT es obligatorio';
  }
  if (!/^\d{1,10}-\d$/.test(nit)) {
    return 'Formato de NIT inválido (Ej: 900123456-1)';
  }
  return null;
};

const validateTelefono = (telefono) => {
  if (telefono && !/^\d{7,15}$/.test(telefono)) {
    return 'El teléfono debe tener entre 7 y 15 dígitos';
  }
  return null;
};

const validateEmail = (email) => {
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'El correo electrónico no es válido';
  }
  return null;
};

function ClienteForm({ show, onHide, cliente, onSuccess }) {
  const [formData, setFormData] = useState({
    nombre: '',
    nit: '',
    direccion: '',
    telefono: '',
    correo: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const isEdit = !!cliente?.idCliente;

  useEffect(() => {
    if (cliente) {
      setFormData({
        nombre: cliente.nombre || '',
        nit: cliente.nit || '',
        direccion: cliente.direccion || '',
        telefono: cliente.telefono || '',
        correo: cliente.correo || ''
      });
    } else {
      setFormData({
        nombre: '',
        nit: '',
        direccion: '',
        telefono: '',
        correo: ''
      });
    }
    setErrors({});
  }, [cliente, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpiar error del campo al modificar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = async () => {
    const newErrors = {};

    const nombreError = validateNombre(formData.nombre);
    if (nombreError) newErrors.nombre = nombreError;

    const nitError = validateNit(formData.nit, isEdit, cliente?.nit);
    if (nitError) newErrors.nit = nitError;

    const telefonoError = validateTelefono(formData.telefono);
    if (telefonoError) newErrors.telefono = telefonoError;

    const emailError = validateEmail(formData.correo);
    if (emailError) newErrors.correo = emailError;

    // Verificar NIT duplicado solo si es nuevo o cambió
    if (!isEdit || (formData.nit !== cliente?.nit)) {
      try {
        const existente = await buscarPorNit(formData.nit);
        if (existente) {
          newErrors.nit = 'Ya existe un cliente con este NIT';
        }
      } catch (error) {
        // Si el NIT no existe, el error 404 es esperado
        if (error.message !== 'Cliente no encontrado') {
          console.error('Error al verificar NIT:', error);
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isValid = await validateForm();
    if (!isValid) {
      setLoading(false);
      toast.error('Por favor, corrija los errores del formulario');
      return;
    }

    try {
      if (isEdit) {
        await actualizarCliente(cliente.idCliente, formData);
        toast.success('Cliente actualizado exitosamente');
      } else {
        await registrarCliente(formData);
        toast.success('Cliente registrado exitosamente');
      }
      
      if (onSuccess) onSuccess();
      onHide();
    } catch (error) {
      toast.error(error.message || 'Error al guardar cliente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered className="fade-in">
      <Modal.Header closeButton>
        <Modal.Title>
          {isEdit ? 'Editar Cliente' : 'Nuevo Cliente'}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nombre *</Form.Label>
                <Form.Control
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  isInvalid={!!errors.nombre}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nombre}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>NIT *</Form.Label>
                <Form.Control
                  type="text"
                  name="nit"
                  value={formData.nit}
                  onChange={handleChange}
                  placeholder="Ej: 900123456-1"
                  isInvalid={!!errors.nit}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nit}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Dirección</Form.Label>
            <Form.Control
              type="text"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              disabled={loading}
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Teléfono</Form.Label>
                <Form.Control
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="Ej: 3001234567"
                  isInvalid={!!errors.telefono}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.telefono}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Correo Electrónico</Form.Label>
                <Form.Control
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="ejemplo@correo.com"
                  isInvalid={!!errors.correo}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.correo}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            <FaTimes className="me-2" /> Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            <FaSave className="me-2" /> {loading ? 'Guardando...' : 'Guardar'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default ClienteForm;
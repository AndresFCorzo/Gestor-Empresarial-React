/**
 * Formulario para registrar/editar productos
 * Incluye validaciones fiscales (IVA)
 * HU-07: Registro de productos fiscales
 */

import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Modal } from 'react-bootstrap';
import { FaSave, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { registrarProducto, actualizarProducto, buscarPorCodigo } from '../../services/productoService';

// Validaciones
const validateNombre = (nombre) => {
  if (!nombre || nombre.trim().length < 3) {
    return 'El nombre debe tener al menos 3 caracteres';
  }
  return null;
};

const validateCodigo = (codigo, isEdit = false, originalCodigo = null) => {
  if (!codigo) {
    return 'El código es obligatorio';
  }
  if (!/^[A-Za-z0-9-]{3,20}$/.test(codigo)) {
    return 'Código inválido (3-20 caracteres alfanuméricos)';
  }
  return null;
};

const validatePrecio = (precio) => {
  if (!precio || precio <= 0) {
    return 'El precio debe ser mayor a cero';
  }
  return null;
};

const validateStock = (stock) => {
  if (stock === undefined || stock === null || stock < 0) {
    return 'El stock no puede ser negativo';
  }
  return null;
};

function ProductoForm({ show, onHide, producto, onSuccess }) {
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    precio: '',
    stock: 0,
    categoria: '',
    aplicaIva: true,
    porcentajeIva: 19
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const isEdit = !!producto?.idProducto;

  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre || '',
        codigo: producto.codigo || '',
        precio: producto.precio || '',
        stock: producto.stock || 0,
        categoria: producto.categoria || '',
        aplicaIva: producto.aplicaIva ?? true,
        porcentajeIva: producto.porcentajeIva || 19
      });
    } else {
      setFormData({
        nombre: '',
        codigo: '',
        precio: '',
        stock: 0,
        categoria: '',
        aplicaIva: true,
        porcentajeIva: 19
      });
    }
    setErrors({});
  }, [producto, show]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = async () => {
    const newErrors = {};

    const nombreError = validateNombre(formData.nombre);
    if (nombreError) newErrors.nombre = nombreError;

    const codigoError = validateCodigo(formData.codigo, isEdit, producto?.codigo);
    if (codigoError) newErrors.codigo = codigoError;

    const precioError = validatePrecio(formData.precio);
    if (precioError) newErrors.precio = precioError;

    const stockError = validateStock(formData.stock);
    if (stockError) newErrors.stock = stockError;

    // Verificar código duplicado
    if (!isEdit || (formData.codigo !== producto?.codigo)) {
      try {
        const existente = await buscarPorCodigo(formData.codigo);
        if (existente) {
          newErrors.codigo = 'Ya existe un producto con este código';
        }
      } catch (error) {
        if (error.message !== 'Producto no encontrado') {
          console.error('Error al verificar código:', error);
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
      const productoData = {
        ...formData,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock),
        porcentajeIva: formData.aplicaIva ? parseFloat(formData.porcentajeIva) : 0
      };

      if (isEdit) {
        await actualizarProducto(producto.idProducto, productoData);
        toast.success('Producto actualizado exitosamente');
      } else {
        await registrarProducto(productoData);
        toast.success('Producto registrado exitosamente');
      }
      
      if (onSuccess) onSuccess();
      onHide();
    } catch (error) {
      toast.error(error.message || 'Error al guardar producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered className="fade-in">
      <Modal.Header closeButton>
        <Modal.Title>
          {isEdit ? 'Editar Producto' : 'Nuevo Producto'}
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
                <Form.Label>Código *</Form.Label>
                <Form.Control
                  type="text"
                  name="codigo"
                  value={formData.codigo}
                  onChange={handleChange}
                  placeholder="Ej: PROD-001"
                  isInvalid={!!errors.codigo}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.codigo}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Precio *</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  isInvalid={!!errors.precio}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.precio}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Stock</Form.Label>
                <Form.Control
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  isInvalid={!!errors.stock}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.stock}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Categoría</Form.Label>
                <Form.Select
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Seleccione una categoría...</option>
                  <option value="Electrónica">Electrónica</option>
                  <option value="Accesorios">Accesorios</option>
                  <option value="Mobiliario">Mobiliario</option>
                  <option value="Servicios">Servicios</option>
                  <option value="Otros">Otros</option>
                </Form.Select>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  name="aplicaIva"
                  label="Aplica IVA"
                  checked={formData.aplicaIva}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Form.Group>
            </Col>
          </Row>

          {formData.aplicaIva && (
            <Form.Group className="mb-3">
              <Form.Label>Porcentaje IVA (%)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                name="porcentajeIva"
                value={formData.porcentajeIva}
                onChange={handleChange}
                disabled={loading}
              />
            </Form.Group>
          )}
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

export default ProductoForm;
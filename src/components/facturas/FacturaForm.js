/**
 * Formulario para emitir facturas
 * HU-01: Automatización de facturación
 * Incluye cálculo automático de subtotales, IVA y totales
 */

import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Modal, Table } from 'react-bootstrap';
import { FaSave, FaTimes, FaTrash, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { emitirFactura } from '../../services/facturaService';
import { listarClientes } from '../../services/clienteService';
import { listarProductos } from '../../services/productoService';

function FacturaForm({ show, onHide, onSuccess }) {
  const [formData, setFormData] = useState({
    numeroFactura: '',
    idCliente: ''
  });
  const [detalles, setDetalles] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [errors, setErrors] = useState({});

  // Cargar datos iniciales
  useEffect(() => {
    const cargarDatos = async () => {
      setLoadingData(true);
      try {
        const [clientesData, productosData] = await Promise.all([
          listarClientes(),
          listarProductos()
        ]);
        setClientes(clientesData);
        setProductos(productosData);
      } catch (error) {
        toast.error('Error al cargar datos necesarios');
      } finally {
        setLoadingData(false);
      }
    };
    
    if (show) {
      cargarDatos();
      // Limpiar formulario al abrir
      setFormData({ numeroFactura: '', idCliente: '' });
      setDetalles([]);
      setErrors({});
    }
  }, [show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const agregarProducto = () => {
    if (!productoSeleccionado) {
      toast.warning('Seleccione un producto');
      return;
    }
    if (cantidad < 1) {
      toast.warning('La cantidad debe ser mayor a cero');
      return;
    }

    const producto = productos.find(p => p.idProducto === parseInt(productoSeleccionado));
    if (!producto) return;

    // Verificar stock
    if (cantidad > producto.stock) {
      toast.warning(`Stock insuficiente. Disponible: ${producto.stock}`);
      return;
    }

    // Verificar si el producto ya está en la factura
    const existingIndex = detalles.findIndex(d => d.idProducto === producto.idProducto);
    
    if (existingIndex !== -1) {
      // Actualizar cantidad
      const nuevosDetalles = [...detalles];
      const nuevaCantidad = nuevosDetalles[existingIndex].cantidad + cantidad;
      if (nuevaCantidad > producto.stock) {
        toast.warning(`Stock insuficiente. Disponible: ${producto.stock}`);
        return;
      }
      nuevosDetalles[existingIndex].cantidad = nuevaCantidad;
      nuevosDetalles[existingIndex].total = nuevaCantidad * producto.precio;
      nuevosDetalles[existingIndex].subtotal = nuevaCantidad * producto.precio;
      nuevosDetalles[existingIndex].valorIva = producto.aplicaIva ? 
        nuevaCantidad * producto.precio * (producto.porcentajeIva / 100) : 0;
      setDetalles(nuevosDetalles);
    } else {
      // Agregar nuevo detalle
      const nuevoDetalle = {
        idProducto: producto.idProducto,
        nombreProducto: producto.nombre,
        cantidad: cantidad,
        precioUnitario: producto.precio,
        subtotal: cantidad * producto.precio,
        valorIva: producto.aplicaIva ? cantidad * producto.precio * (producto.porcentajeIva / 100) : 0,
        total: producto.aplicaIva ? 
          cantidad * producto.precio * (1 + producto.porcentajeIva / 100) : 
          cantidad * producto.precio
      };
      setDetalles([...detalles, nuevoDetalle]);
    }

    setProductoSeleccionado('');
    setCantidad(1);
  };

  const eliminarProducto = (index) => {
    const nuevosDetalles = [...detalles];
    nuevosDetalles.splice(index, 1);
    setDetalles(nuevosDetalles);
  };

  const calcularTotales = () => {
    const subtotal = detalles.reduce((sum, d) => sum + d.subtotal, 0);
    const totalIva = detalles.reduce((sum, d) => sum + d.valorIva, 0);
    const total = detalles.reduce((sum, d) => sum + d.total, 0);
    return { subtotal, totalIva, total };
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.numeroFactura.trim()) {
      newErrors.numeroFactura = 'El número de factura es obligatorio';
    }
    if (!formData.idCliente) {
      newErrors.idCliente = 'Debe seleccionar un cliente';
    }
    if (detalles.length === 0) {
      newErrors.detalles = 'La factura debe tener al menos un producto';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Por favor, complete todos los campos requeridos');
      return;
    }

    setLoading(true);
    
    try {
      const facturaData = {
        numeroFactura: formData.numeroFactura,
        idCliente: parseInt(formData.idCliente),
        detalles: detalles.map(d => ({
          idProducto: d.idProducto,
          cantidad: d.cantidad
        }))
      };
      
      await emitirFactura(facturaData);
      toast.success('Factura emitida exitosamente');
      
      if (onSuccess) onSuccess();
      onHide();
    } catch (error) {
      toast.error(error.message || 'Error al emitir factura');
    } finally {
      setLoading(false);
    }
  };

  const { subtotal, totalIva, total } = calcularTotales();

  if (loadingData) {
    return (
      <Modal show={show} onHide={onHide} size="lg" centered>
        <Modal.Body className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando datos...</p>
        </Modal.Body>
      </Modal>
    );
  }

  return (
    <Modal show={show} onHide={onHide} size="lg" centered className="fade-in">
      <Modal.Header closeButton>
        <Modal.Title>
          Emitir Factura
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Número Factura *</Form.Label>
                <Form.Control
                  type="text"
                  name="numeroFactura"
                  value={formData.numeroFactura}
                  onChange={handleChange}
                  placeholder="Ej: FAC-001"
                  isInvalid={!!errors.numeroFactura}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.numeroFactura}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Cliente *</Form.Label>
                <Form.Select
                  name="idCliente"
                  value={formData.idCliente}
                  onChange={handleChange}
                  isInvalid={!!errors.idCliente}
                  disabled={loading}
                >
                  <option value="">Seleccione un cliente...</option>
                  {clientes.map(cliente => (
                    <option key={cliente.idCliente} value={cliente.idCliente}>
                      {cliente.nombre} - {cliente.nit}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.idCliente}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <hr />

          <h6>Agregar Productos</h6>
          <Row className="align-items-end">
            <Col md={6}>
              <Form.Group className="mb-2">
                <Form.Label>Producto</Form.Label>
                <Form.Select
                  value={productoSeleccionado}
                  onChange={(e) => setProductoSeleccionado(e.target.value)}
                  disabled={loading}
                >
                  <option value="">Seleccione un producto...</option>
                  {productos.map(producto => (
                    <option key={producto.idProducto} value={producto.idProducto}>
                      {producto.nombre} - ${producto.precio?.toLocaleString()} (Stock: {producto.stock})
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group className="mb-2">
                <Form.Label>Cantidad</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(parseInt(e.target.value) || 1)}
                  disabled={loading}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Button 
                variant="primary" 
                onClick={agregarProducto}
                disabled={loading || !productoSeleccionado}
                className="w-100"
              >
                <FaPlus className="me-2" /> Agregar
              </Button>
            </Col>
          </Row>

          {errors.detalles && (
            <div className="text-danger small mt-2">{errors.detalles}</div>
          )}

          <hr />

          <h6>Detalle de Factura</h6>
          <div className="table-responsive">
            <Table size="sm" className="mb-0">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cant</th>
                  <th>Precio Unit.</th>
                  <th>Subtotal</th>
                  <th>IVA</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {detalles.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-3 text-muted">
                      No hay productos agregados
                    </td>
                  </tr>
                ) : (
                  detalles.map((detalle, index) => (
                    <tr key={index}>
                      <td>{detalle.nombreProducto}</td>
                      <td className="text-center">{detalle.cantidad}</td>
                      <td className="text-end">${detalle.precioUnitario?.toLocaleString()}</td>
                      <td className="text-end">${detalle.subtotal?.toLocaleString()}</td>
                      <td className="text-end">${detalle.valorIva?.toLocaleString()}</td>
                      <td className="text-end">${detalle.total?.toLocaleString()}</td>
                      <td>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => eliminarProducto(index)}
                          disabled={loading}
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              <tfoot>
                <tr className="table-primary">
                  <th colSpan="3" className="text-end">SUBTOTAL</th>
                  <th className="text-end">${subtotal?.toLocaleString()}</th>
                  <th></th><th></th><th></th>
                </tr>
                <tr className="table-info">
                  <th colSpan="3" className="text-end">IVA</th>
                  <th className="text-end">${totalIva?.toLocaleString()}</th>
                  <th></th><th></th><th></th>
                </tr>
                <tr className="table-success">
                  <th colSpan="3" className="text-end">TOTAL</th>
                  <th className="text-end">${total?.toLocaleString()}</th>
                  <th></th><th></th><th></th>
                </tr>
              </tfoot>
            </Table>
          </div>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            <FaTimes className="me-2" /> Cancelar
          </Button>
          <Button type="submit" variant="success" disabled={loading}>
            <FaSave className="me-2" /> {loading ? 'Emite...' : 'Emitir Factura'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default FacturaForm;
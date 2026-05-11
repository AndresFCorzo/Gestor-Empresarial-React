/**
 * Lista de productos con opciones CRUD
 * HU-07: Registro de productos fiscales
 */

import React, { useState, useEffect } from 'react';
import { Table, Button, ButtonGroup, Badge, Form, InputGroup } from 'react-bootstrap';
import { FaEdit, FaTrash, FaEye, FaSearch, FaPlus, FaSync } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { listarProductos, eliminarProducto } from '../../services/productoService';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmModal from '../common/ConfirmModal';

function ProductoList({ onEdit, onView, onRefresh }) {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState(null);

  const cargarProductos = async () => {
    setLoading(true);
    try {
      const data = await listarProductos();
      setProductos(data);
    } catch (error) {
      toast.error(error.message || 'Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleDelete = async () => {
    if (!selectedProducto) return;
    
    try {
      await eliminarProducto(selectedProducto.idProducto);
      toast.success('Producto eliminado exitosamente');
      setShowConfirm(false);
      cargarProductos();
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error(error.message || 'Error al eliminar producto');
    }
  };

  const handleConfirmDelete = (producto) => {
    setSelectedProducto(producto);
    setShowConfirm(true);
  };

  // Filtrar productos
  const filteredProductos = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    producto.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner message="Cargando productos..." />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Lista de Productos</h2>
        <Button variant="primary" onClick={() => onEdit(null)}>
          <FaPlus className="me-2" /> Nuevo Producto
        </Button>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <InputGroup>
            <InputGroup.Text><FaSearch /></InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Buscar por nombre o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary" onClick={cargarProductos}>
              <FaSync />
            </Button>
          </InputGroup>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>IVA</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredProductos.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No hay productos registrados
                    </td>
                  </tr>
                ) : (
                  filteredProductos.map((producto) => (
                    <tr key={producto.idProducto}>
                      <td>{producto.idProducto}</td>
                      <td><Badge bg="secondary">{producto.codigo}</Badge></td>
                      <td>{producto.nombre}</td>
                      <td>${producto.precio?.toLocaleString()}</td>
                      <td>
                        <Badge bg={producto.stock <= 5 ? 'danger' : producto.stock <= 10 ? 'warning' : 'success'}>
                          {producto.stock}
                        </Badge>
                      </td>
                      <td>
                        {producto.aplicaIva ? (
                          <Badge bg="info">{producto.porcentajeIva}%</Badge>
                        ) : (
                          <Badge bg="secondary">Exento</Badge>
                        )}
                      </td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button variant="info" onClick={() => onView(producto)}>
                            <FaEye />
                          </Button>
                          <Button variant="warning" onClick={() => onEdit(producto)}>
                            <FaEdit />
                          </Button>
                          <Button variant="danger" onClick={() => handleConfirmDelete(producto)}>
                            <FaTrash />
                          </Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>

      <ConfirmModal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Eliminar Producto"
        message={`¿Está seguro que desea eliminar el producto "${selectedProducto?.nombre}"?`}
      />
    </>
  );
}

export default ProductoList;
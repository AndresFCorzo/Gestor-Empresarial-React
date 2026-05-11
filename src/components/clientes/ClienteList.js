/**
 * Lista de clientes con opciones CRUD
 * HU-01: Gestión de clientes
 */

import React, { useState, useEffect } from 'react';
import { Table, Button, ButtonGroup, Badge, Form, InputGroup } from 'react-bootstrap';
import { FaEdit, FaTrash, FaEye, FaSearch, FaPlus, FaSync } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { listarClientes, eliminarCliente } from '../../services/clienteService';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmModal from '../common/ConfirmModal';

function ClienteList({ onEdit, onView, onRefresh }) {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState(null);

  const cargarClientes = async () => {
    setLoading(true);
    try {
      const data = await listarClientes();
      setClientes(data);
    } catch (error) {
      toast.error(error.message || 'Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const handleDelete = async () => {
    if (!selectedCliente) return;
    
    try {
      await eliminarCliente(selectedCliente.idCliente);
      toast.success('Cliente eliminado exitosamente');
      setShowConfirm(false);
      cargarClientes();
      if (onRefresh) onRefresh();
    } catch (error) {
      toast.error(error.message || 'Error al eliminar cliente');
    }
  };

  const handleConfirmDelete = (cliente) => {
    setSelectedCliente(cliente);
    setShowConfirm(true);
  };

  // Filtrar clientes por búsqueda
  const filteredClientes = clientes.filter(cliente =>
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.nit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner message="Cargando clientes..." />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Lista de Clientes</h2>
        <Button variant="primary" onClick={() => onEdit(null)}>
          <FaPlus className="me-2" /> Nuevo Cliente
        </Button>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <InputGroup>
            <InputGroup.Text><FaSearch /></InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Buscar por nombre o NIT..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary" onClick={cargarClientes}>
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
                  <th>Nombre</th>
                  <th>NIT</th>
                  <th>Teléfono</th>
                  <th>Correo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredClientes.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      No hay clientes registrados
                    </td>
                  </tr>
                ) : (
                  filteredClientes.map((cliente) => (
                    <tr key={cliente.idCliente}>
                      <td>{cliente.idCliente}</td>
                      <td>{cliente.nombre}</td>
                      <td><Badge bg="secondary">{cliente.nit}</Badge></td>
                      <td>{cliente.telefono || '-'}</td>
                      <td>{cliente.correo || '-'}</td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button variant="info" onClick={() => onView(cliente)}>
                            <FaEye />
                          </Button>
                          <Button variant="warning" onClick={() => onEdit(cliente)}>
                            <FaEdit />
                          </Button>
                          <Button variant="danger" onClick={() => handleConfirmDelete(cliente)}>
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
        title="Eliminar Cliente"
        message={`¿Está seguro que desea eliminar al cliente "${selectedCliente?.nombre}"?`}
      />
    </>
  );
}

export default ClienteList;
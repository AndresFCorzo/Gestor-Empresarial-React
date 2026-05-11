/**
 * Componente de reporte de ventas
 * HU-06: Generación de reportes contables
 * 
 * @author Andres Felipe Corzo Angarita
 */

import React, { useState } from 'react';
import { Form, Button, Row, Col, Card, Table, Alert } from 'react-bootstrap';
import { FaFileExcel, FaPrint, FaSearch, FaChartLine, FaDownload } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { reporteVentas } from '../../services/facturaService';
import LoadingSpinner from '../common/LoadingSpinner';
import { formatCurrency, formatDate } from '../../utils/formatters';

function ReporteVentas() {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [loading, setLoading] = useState(false);
  const [reporte, setReporte] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!fechaInicio || !fechaFin) {
      toast.warning('Seleccione ambas fechas');
      return;
    }

    if (new Date(fechaInicio) > new Date(fechaFin)) {
      toast.error('La fecha inicio no puede ser mayor a la fecha fin');
      return;
    }

    setLoading(true);
    try {
      const data = await reporteVentas(fechaInicio, fechaFin);
      setReporte(data);
      toast.success('Reporte generado exitosamente');
    } catch (error) {
      toast.error(error.message || 'Error al generar reporte');
    } finally {
      setLoading(false);
    }
  };

  const exportarExcel = () => {
    if (!reporte || !reporte.facturas || reporte.facturas.length === 0) {
      toast.warning('No hay datos para exportar');
      return;
    }

    // Crear contenido CSV
    const headers = ['Factura', 'Fecha', 'Cliente', 'Producto', 'Cantidad', 'Valor Unitario', 'Total'];
    const rows = [];

    reporte.facturas.forEach(factura => {
      factura.detalles.forEach(detalle => {
        rows.push([
          factura.numeroFactura,
          formatDate(factura.fecha),
          factura.cliente?.nombre || 'N/A',
          detalle.producto?.nombre || 'N/A',
          detalle.cantidad,
          detalle.precioUnitario,
          detalle.total
        ]);
      });
    });

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    // Descargar archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', `reporte_ventas_${fechaInicio}_a_${fechaFin}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('Reporte exportado a Excel');
  };

  const imprimirReporte = () => {
    window.print();
  };

  if (loading) return <LoadingSpinner message="Generando reporte..." />;

  return (
    <div className="fade-in">
      <h2 className="mb-4">
        <FaChartLine className="me-2" />
        Reporte de Ventas
      </h2>

      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Fecha Inicio</Form.Label>
                  <Form.Control
                    type="date"
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Fecha Fin</Form.Label>
                  <Form.Control
                    type="date"
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4} className="d-flex align-items-end">
                <Button type="submit" variant="primary" className="w-100">
                  <FaSearch className="me-2" /> Generar Reporte
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {reporte && (
        <Card className="fade-in">
          <Card.Header className="bg-info text-white">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                Resultados del Reporte
              </h5>
              <div className="no-print">
                <Button variant="light" size="sm" className="me-2" onClick={exportarExcel}>
                  <FaFileExcel className="me-1" /> Excel
                </Button>
                <Button variant="light" size="sm" onClick={imprimirReporte}>
                  <FaPrint className="me-1" /> Imprimir
                </Button>
              </div>
            </div>
          </Card.Header>
          <Card.Body>
            <div className="mb-3">
              <Alert variant="info">
                <strong>Período:</strong> {formatDate(fechaInicio)} al {formatDate(fechaFin)}
                <br />
                <strong>Total facturas:</strong> {reporte.totalFacturas || 0}
              </Alert>
            </div>

            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>Factura</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Valor Unitario</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {reporte.facturas?.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4">
                        No hay ventas en el período seleccionado
                      </td>
                    </tr>
                  ) : (
                    reporte.facturas?.map((factura, idx) => (
                      factura.detalles.map((detalle, detIdx) => (
                        <tr key={`${idx}-${detIdx}`}>
                          {detIdx === 0 && (
                            <>
                              <td rowSpan={factura.detalles.length}>{factura.numeroFactura}</td>
                              <td rowSpan={factura.detalles.length}>{formatDate(factura.fecha)}</td>
                              <td rowSpan={factura.detalles.length}>{factura.cliente?.nombre || 'N/A'}</td>
                            </>
                          )}
                          <td>{detalle.producto?.nombre || 'N/A'}</td>
                          <td className="text-center">{detalle.cantidad}</td>
                          <td className="text-end">{formatCurrency(detalle.precioUnitario)}</td>
                          <td className="text-end">{formatCurrency(detalle.total)}</td>
                        </tr>
                      ))
                    ))
                  )}
                </tbody>
                <tfoot>
                  <tr className="table-success">
                    <th colSpan="6" className="text-end">TOTAL GENERAL</th>
                    <th className="text-end">{formatCurrency(reporte.totalGeneral)}</th>
                  </tr>
                </tfoot>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}

export default ReporteVentas;
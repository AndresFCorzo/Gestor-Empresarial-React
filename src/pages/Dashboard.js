/**
 * Dashboard principal con tarjetas de navegación y métricas
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Card } from 'react-bootstrap';
import { FaUsers, FaBox, FaReceipt, FaChartLine } from 'react-icons/fa';

function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: 'Clientes',
      icon: <FaUsers size={48} />,
      color: 'primary',
      description: 'Gestionar clientes del sistema',
      path: '/clientes'
    },
    {
      title: 'Productos',
      icon: <FaBox size={48} />,
      color: 'success',
      description: 'Gestionar inventario',
      path: '/productos'
    },
    {
      title: 'Facturación',
      icon: <FaReceipt size={48} />,
      color: 'warning',
      description: 'Emitir y gestionar facturas',
      path: '/facturas'
    },
    {
      title: 'Reportes',
      icon: <FaChartLine size={48} />,
      color: 'info',
      description: 'Reportes contables',
      path: '/reportes'
    }
  ];

  return (
    <div className="fade-in">
      <h2 className="mb-4">Dashboard</h2>
      <Row>
        {cards.map((card, index) => (
          <Col md={3} key={index} className="mb-3">
            <Card 
              className={`dashboard-card text-white bg-${card.color} cursor-pointer`}
              onClick={() => navigate(card.path)}
              style={{ cursor: 'pointer' }}
            >
              <Card.Body className="text-center">
                {card.icon}
                <h4 className="mt-2">{card.title}</h4>
                <p className="mb-0 small">{card.description}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Dashboard;
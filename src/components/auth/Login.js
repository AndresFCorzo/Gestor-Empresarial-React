/**
 * Componente de inicio de sesión
 * Autentica al usuario contra la API de Spring Boot
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { FaEnvelope, FaLock, FaBuilding } from 'react-icons/fa';
import { login as loginService } from '../../services/authService';

function Login({ onLogin }) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validaciones de formato
      if (!correo.trim()) {
        throw new Error('El correo es obligatorio');
      }
      if (!contrasena.trim()) {
        throw new Error('La contraseña es obligatoria');
      }
      if (!correo.includes('@')) {
        throw new Error('El correo no tiene un formato válido');
      }

      const response = await loginService(correo, contrasena);
      
      if (response && response.usuario) {
        onLogin(response.usuario);
        navigate('/dashboard');
      } else {
        setError('Credenciales incorrectas');
      }
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={5} lg={4}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <FaBuilding size={48} className="text-primary mb-3" />
                  <h2 className="h3 mb-2">Gestor Empresarial</h2>
                  <p className="text-muted">Inicie sesión para continuar</p>
                </div>

                {error && (
                  <Alert variant="danger" className="mb-3">
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="d-flex align-items-center">
                      <FaEnvelope className="me-2" /> Correo Electrónico
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="admin@gestorempresarial.com"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      disabled={loading}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="d-flex align-items-center">
                      <FaLock className="me-2" /> Contraseña
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="••••••••"
                      value={contrasena}
                      onChange={(e) => setContrasena(e.target.value)}
                      disabled={loading}
                      required
                    />
                  </Form.Group>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="w-100 py-2"
                    disabled={loading}
                  >
                    {loading ? 'Ingresando...' : 'Iniciar Sesión'}
                  </Button>
                </Form>

                <hr className="my-4" />
                
                <div className="text-center">
                  <small className="text-muted">
                    Demo: admin@gestorempresarial.com / admin123
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;
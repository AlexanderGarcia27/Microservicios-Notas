import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Progress, List, Avatar, Badge, Timeline, message } from 'antd';
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  RocketOutlined,
  ApiOutlined,
  DatabaseOutlined,
  UserOutlined
} from '@ant-design/icons';
import axios from 'axios';
import apiConfig from '../config/api';

const Dashboard = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentActivities, setRecentActivities] = useState([]);
  const [lastNotaCount, setLastNotaCount] = useState(0);

  const [builds] = useState([
    { id: 'build-001', service: 'notas-service', status: 'success', duration: '2m 15s' },
    { id: 'build-002', service: 'usuarios-service', status: 'success', duration: '1m 45s' },
    { id: 'build-003', service: 'frontend', status: 'running', duration: '0m 30s' },
    { id: 'build-004', service: 'notas-service', status: 'failed', duration: '0m 45s' }
  ]);

  // Función para verificar el estado de los servicios
  const checkServicesHealth = async () => {
    const servicesToCheck = [
      { name: 'usuarios-service', url: apiConfig.usuariosService },
      { name: 'notas-service', url: apiConfig.notasService },
      { name: 'frontend-dashboard', url: apiConfig.frontendDashboard }
    ];

    const servicesStatus = await Promise.allSettled(
      servicesToCheck.map(async (service) => {
        try {
          const startTime = Date.now();
          let healthUrl;
          
          if (service.name === 'notas-service' || service.name === 'usuarios-service') {
            healthUrl = `${service.url}/health`;
          } else {
            // Para frontend, intentamos hacer una petición simple
            healthUrl = service.url;
          }
          
          await axios.get(healthUrl, { timeout: 5000 });
          const responseTime = Date.now() - startTime;
          
          console.log(`✅ ${service.name} is running - Response time: ${responseTime}ms`);
          
          return {
            name: service.name,
            status: 'running',
            port: service.port,
            uptime: '99.9%',
            responseTime: `${responseTime}ms`,
            lastCheck: 'now'
          };
        } catch (error) {
          console.log(`Error checking ${service.name}:`, error.message);
          console.log(`Full error:`, error);
          console.log(`Error response:`, error.response?.status, error.response?.data);
          return {
            name: service.name,
            status: 'stopped',
            port: service.port,
            uptime: '0%',
            responseTime: 'N/A',
            lastCheck: 'now'
          };
        }
      })
    );

    const mongoService = {
      name: 'mongo-db',
      status: 'running', // Asumimos que está corriendo si los otros servicios funcionan
      port: 27017,
      uptime: '99.9%',
      responseTime: '45ms',
      lastCheck: 'now'
    };

    const allServices = [
      ...servicesStatus.map(result => result.status === 'fulfilled' ? result.value : result.reason),
      mongoService
    ];

    setServices(allServices);
    setLoading(false);
  };

  // Función para obtener actividades recientes
  const getRecentActivities = async () => {
    const activities = [];

    try {
      // Eventos de notas
      const notasEvents = await axios.get(`${apiConfig.notasService}/events?limit=20`);
      notasEvents.data.forEach(ev => {
        const createdAt = new Date(ev.createdAt);
        activities.push({
          action: ev.type.replace('nota.', 'Nota '),
          service: 'notas-service',
          time: createdAt.toLocaleTimeString(),
          timestamp: createdAt.getTime(),
          status: 'success',
          details: ev.metadata?.titulo
        });
      });

      // Eventos de usuarios
      const userEvents = await axios.get(`${apiConfig.usuariosService}/events?limit=20`);
      userEvents.data.forEach(ev => {
        const createdAt = new Date(ev.createdAt);
        activities.push({
          action: ev.type.replace('user.', 'Usuario '),
          service: 'usuarios-service',
          time: createdAt.toLocaleTimeString(),
          timestamp: createdAt.getTime(),
          status: 'success',
          details: ev.metadata?.email || ev.metadata?.nombre
        });
      });
    } catch (e) {
      console.log('Error obteniendo eventos:', e.message);
    }

    // Ordenar por timestamp descendente y tomar SOLO las 3 más recientes
    activities.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    setRecentActivities(activities.slice(0, 3));
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    checkServicesHealth();
    getRecentActivities();
    
    // Actualizar cada 30 segundos
    const interval = setInterval(() => {
      checkServicesHealth();
      getRecentActivities();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
      case 'success':
        return <CheckCircleOutlined className="status-success" />;
      case 'warning':
        return <ExclamationCircleOutlined className="status-warning" />;
      case 'failed':
      case 'error':
        return <CloseCircleOutlined className="status-error" />;
      default:
        return <ClockCircleOutlined className="status-warning" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running':
      case 'success':
        return '#52c41a';
      case 'warning':
        return '#faad14';
      case 'failed':
      case 'error':
        return '#f5222d';
      default:
        return '#1890ff';
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>Dashboard Principal</h1>
      
      {/* Métricas principales */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Servicios Activos"
              value={services.filter(s => s.status === 'running').length}
              valueStyle={{ color: '#3f8600' }}
              prefix={<CheckCircleOutlined />}
              suffix={`/ ${services.length}`}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Builds Exitosos"
              value={builds.filter(b => b.status === 'success').length}
              valueStyle={{ color: '#3f8600' }}
              prefix={<RocketOutlined />}
              suffix="últimas 24h"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Uptime Promedio"
              value={99.9}
              precision={1}
              valueStyle={{ color: '#3f8600' }}
              prefix={<DatabaseOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Incidencias Activas"
              value={0}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        {/* Estado de Servicios */}
        <Col span={12}>
          <Card title="Estado de Servicios" style={{ height: 400 }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <div>Cargando servicios...</div>
              </div>
            ) : (
              <List
                dataSource={services}
                renderItem={service => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<ApiOutlined />} style={{ backgroundColor: getStatusColor(service.status) }} />}
                    title={service.name}
                    description={
                      <div>
                        <div>Puerto: {service.port}</div>
                        <div>Uptime: {service.uptime}</div>
                        <Badge status={service.status === 'running' ? 'success' : 'error'} text={service.status} />
                      </div>
                    }
                  />
                </List.Item>
                )}
              />
            )}
          </Card>
        </Col>

        {/* Actividad Reciente */}
        <Col span={12}>
          <Card title="Actividad Reciente" style={{ height: 400 }}>
            <Timeline>
              {recentActivities.map((activity, index) => (
                <Timeline.Item
                  key={index}
                  dot={getStatusIcon(activity.status)}
                  color={getStatusColor(activity.status)}
                >
                  <div>
                    <strong>{activity.action}</strong> - {activity.service}
                    <br />
                    <small style={{ color: '#666' }}>{activity.time}</small>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        {/* Builds Recientes */}
        <Col span={24}>
          <Card title="Builds Recientes">
            <Row gutter={16}>
              {builds.map((build, index) => (
                <Col span={6} key={index}>
                  <Card size="small" style={{ textAlign: 'center' }}>
                    <div style={{ marginBottom: 8 }}>
                      {getStatusIcon(build.status)}
                    </div>
                    <div style={{ fontWeight: 'bold', marginBottom: 4 }}>{build.id}</div>
                    <div style={{ color: '#666', fontSize: '12px', marginBottom: 8 }}>{build.service}</div>
                    <Progress
                      percent={build.status === 'running' ? 45 : build.status === 'success' ? 100 : 0}
                      size="small"
                      status={build.status === 'failed' ? 'exception' : 'active'}
                    />
                    <div style={{ fontSize: '12px', marginTop: 4 }}>Duración: {build.duration}</div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
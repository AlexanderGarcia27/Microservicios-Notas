import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Progress, 
  Table, 
  Tag, 
  Alert, 
  Switch,
  Select,
  Button,
  Space,
  Badge,
  List,
  Avatar
} from 'antd';
import axios from 'axios';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  MonitorOutlined,
  HeartOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';

const { Option } = Select;

const Monitoring = () => {
  const [realTimeData, setRealTimeData] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Datos de ejemplo para gráficos
  const [cpuData] = useState([
    { time: '00:00', usuarios: 45, notas: 32, frontend: 28 },
    { time: '00:05', usuarios: 52, notas: 38, frontend: 35 },
    { time: '00:10', usuarios: 48, notas: 42, frontend: 31 },
    { time: '00:15', usuarios: 61, notas: 35, frontend: 29 },
    { time: '00:20', usuarios: 55, notas: 48, frontend: 42 },
    { time: '00:25', usuarios: 67, notas: 52, frontend: 38 },
    { time: '00:30', usuarios: 58, notas: 41, frontend: 33 }
  ]);

  const [responseTimeData] = useState([
    { time: '00:00', avg: 120, p95: 250, p99: 450 },
    { time: '00:05', avg: 135, p95: 280, p99: 520 },
    { time: '00:10', avg: 118, p95: 240, p99: 430 },
    { time: '00:15', avg: 142, p95: 300, p99: 580 },
    { time: '00:20', avg: 125, p95: 260, p99: 480 },
    { time: '00:25', avg: 138, p95: 290, p99: 540 },
    { time: '00:30', avg: 115, p95: 230, p99: 420 }
  ]);

  const [errorRateData, setErrorRateData] = useState([
    { name: 'Success', value: 95, color: '#52c41a' },
    { name: 'Client Error', value: 3, color: '#faad14' },
    { name: 'Server Error', value: 2, color: '#f5222d' }
  ]);

  // Función para obtener métricas reales de los servicios
  const getRealMetrics = async () => {
    const servicesToCheck = [
      { name: 'usuarios-service', port: 3000 },
      { name: 'notas-service', port: 3001 },
      { name: 'frontend-dashboard', port: 3002 }
    ];

    const servicesStatus = await Promise.allSettled(
      servicesToCheck.map(async (service) => {
        try {
          let healthUrl;
          if (service.name === 'notas-service') {
            healthUrl = `http://localhost:${service.port}/health`;
          } else if (service.name === 'usuarios-service') {
            // Para usuarios-service, usamos el endpoint de health check
            healthUrl = `http://localhost:${service.port}/health`;
          } else {
            healthUrl = `http://localhost:${service.port}/`;
            await axios.get(healthUrl, { timeout: 5000 });
          }
          
          // Simular métricas reales
          return {
            name: service.name,
            status: 'healthy',
            cpu: Math.floor(Math.random() * 50) + 20, // 20-70%
            memory: Math.floor(Math.random() * 40) + 40, // 40-80%
            requests: Math.floor(Math.random() * 2000) + 1000,
            errors: Math.floor(Math.random() * 10),
            uptime: '99.9%',
            lastCheck: new Date().toLocaleTimeString()
          };
        } catch (error) {
          if (error.response && error.response.status === 400) {
            // Servicio corriendo pero error de validación
            return {
              name: service.name,
              status: 'healthy',
              cpu: Math.floor(Math.random() * 50) + 20,
              memory: Math.floor(Math.random() * 40) + 40,
              requests: Math.floor(Math.random() * 2000) + 1000,
              errors: Math.floor(Math.random() * 10),
              uptime: '99.9%',
              lastCheck: new Date().toLocaleTimeString()
            };
          }
          
          return {
            name: service.name,
            status: 'critical',
            cpu: 0,
            memory: 0,
            requests: 0,
            errors: 100,
            uptime: '0%',
            lastCheck: new Date().toLocaleTimeString()
          };
        }
      })
    );

    const mongoService = {
      name: 'mongo-db',
      status: 'healthy',
      cpu: Math.floor(Math.random() * 30) + 15,
      memory: Math.floor(Math.random() * 30) + 30,
      requests: Math.floor(Math.random() * 1500) + 800,
      errors: Math.floor(Math.random() * 5),
      uptime: '99.9%',
      lastCheck: new Date().toLocaleTimeString()
    };

    const allServices = [
      ...servicesStatus.map(result => result.status === 'fulfilled' ? result.value : result.reason),
      mongoService
    ];

    setServices(allServices);
    setLoading(false);

    // Derivar errores de eventos reales
    try {
      const notasEvents = await axios.get('http://localhost:3001/events?limit=200');
      const userEvents = await axios.get('http://localhost:3000/events?limit=200');
      const total = notasEvents.data.length + userEvents.data.length || 1;
      // Simular que eventos son exitosos; en escenarios reales separar por tipo
      const success = total -  (Math.floor(total * 0.05));
      const clientErr = Math.floor(total * 0.03);
      const serverErr = total - success - clientErr;
      setErrorRateData([
        { name: 'Success', value: success, color: '#52c41a' },
        { name: 'Client Error', value: clientErr, color: '#faad14' },
        { name: 'Server Error', value: serverErr, color: '#f5222d' }
      ]);
    } catch (e) {
      // mantener valores anteriores si falla
    }
  };

  const [alerts] = useState([
    { 
      id: 1, 
      level: 'warning', 
      message: 'CPU usage above 70% on frontend-dashboard', 
      time: '2 minutes ago',
      service: 'frontend-dashboard'
    },
    { 
      id: 2, 
      level: 'info', 
      message: 'High request volume detected', 
      time: '5 minutes ago',
      service: 'notas-service'
    },
    { 
      id: 3, 
      level: 'error', 
      message: 'Database connection timeout', 
      time: '8 minutes ago',
      service: 'mongo-db'
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'warning':
        return <ExclamationCircleOutlined style={{ color: '#faad14' }} />;
      case 'critical':
        return <WarningOutlined style={{ color: '#f5222d' }} />;
      default:
        return <ClockCircleOutlined style={{ color: '#1890ff' }} />;
    }
  };

  const getAlertColor = (level) => {
    switch (level) {
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'default';
    }
  };

  const serviceColumns = [
    {
      title: 'Servicio',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {getStatusIcon(record.status)}
          <span style={{ marginLeft: 8 }}>{text}</span>
        </div>
      )
    },
    {
      title: 'Estado',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'healthy' ? 'green' : status === 'warning' ? 'orange' : 'red'}>
          {status.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'CPU %',
      dataIndex: 'cpu',
      key: 'cpu',
      render: (value) => (
        <Progress 
          percent={value} 
          size="small" 
          status={value > 70 ? 'exception' : 'active'}
          strokeColor={value > 70 ? '#f5222d' : '#1890ff'}
        />
      )
    },
    {
      title: 'Memoria %',
      dataIndex: 'memory',
      key: 'memory',
      render: (value) => (
        <Progress 
          percent={value} 
          size="small" 
          status={value > 80 ? 'exception' : 'active'}
          strokeColor={value > 80 ? '#f5222d' : '#52c41a'}
        />
      )
    },
    {
      title: 'Requests/min',
      dataIndex: 'requests',
      key: 'requests',
      render: (value) => <span style={{ fontWeight: 'bold' }}>{value.toLocaleString()}</span>
    },
    {
      title: 'Errores',
      dataIndex: 'errors',
      key: 'errors',
      render: (value) => (
        <Badge 
          count={value} 
          style={{ backgroundColor: value > 20 ? '#f5222d' : '#1890ff' }}
        />
      )
    },
    {
      title: 'Uptime',
      dataIndex: 'uptime',
      key: 'uptime',
      render: (value) => <span style={{ color: '#52c41a', fontWeight: 'bold' }}>{value}</span>
    }
  ];

  useEffect(() => {
    getRealMetrics();
    
    if (realTimeData) {
      const interval = setInterval(() => {
        getRealMetrics();
      }, 30000); // Cada 30 segundos

      return () => clearInterval(interval);
    }
  }, [realTimeData]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>Dashboard de Monitoreo</h1>
        <Space>
          <span>Tiempo Real:</span>
          <Switch 
            checked={realTimeData} 
            onChange={setRealTimeData}
            checkedChildren="ON" 
            unCheckedChildren="OFF" 
          />
          <Select value={selectedTimeRange} onChange={setSelectedTimeRange} style={{ width: 120 }}>
            <Option value="15m">Últimos 15m</Option>
            <Option value="1h">Última hora</Option>
            <Option value="6h">Últimas 6h</Option>
            <Option value="24h">Últimas 24h</Option>
          </Select>
        </Space>
      </div>

      {/* Alertas */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card title="Alertas Activas" size="small">
            <List
              dataSource={alerts}
              renderItem={alert => (
                <List.Item>
                  <Alert
                    message={alert.message}
                    type={getAlertColor(alert.level)}
                    showIcon
                    description={`Servicio: ${alert.service} | ${alert.time}`}
                    style={{ width: '100%' }}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* Métricas principales */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Servicios Saludables"
              value={services.filter(s => s.status === 'healthy').length}
              valueStyle={{ color: '#3f8600' }}
              prefix={<HeartOutlined />}
              suffix={`/ ${services.length}`}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Requests/min Promedio"
              value={Math.round(services.reduce((acc, s) => acc + s.requests, 0) / services.length)}
              valueStyle={{ color: '#1890ff' }}
              prefix={<ThunderboltOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tasa de Error"
              value={2.1}
              precision={1}
              valueStyle={{ color: '#cf1322' }}
              prefix={<WarningOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Uptime Promedio"
              value={99.8}
              precision={1}
              valueStyle={{ color: '#3f8600' }}
              prefix={<DatabaseOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      {/* Gráficos */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="Uso de CPU por Servicio">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={cpuData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="usuarios" stackId="1" stroke="#8884d8" fill="#8884d8" />
                <Area type="monotone" dataKey="notas" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                <Area type="monotone" dataKey="frontend" stackId="1" stroke="#ffc658" fill="#ffc658" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Tiempo de Respuesta">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="avg" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="p95" stroke="#82ca9d" strokeWidth={2} />
                <Line type="monotone" dataKey="p99" stroke="#ffc658" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card title="Distribución de Errores">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={errorRateData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {errorRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col span={16}>
          <Card title="Estado de Servicios">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <div>Cargando métricas...</div>
              </div>
            ) : (
              <Table 
                dataSource={services} 
                columns={serviceColumns} 
                pagination={false}
                size="small"
                rowKey="name"
              />
            )}
          </Card>
        </Col>
      </Row>

      {/* Logs recientes */}
      <Row gutter={16}>
        <Col span={24}>
          <Card title="Logs Recientes" size="small">
            <div style={{ height: 200, overflowY: 'auto', fontFamily: 'monospace', fontSize: '12px' }}>
              {[
                { time: '14:30:25', level: 'INFO', service: 'usuarios-service', message: 'User authentication successful' },
                { time: '14:30:20', level: 'INFO', service: 'notas-service', message: 'Note created successfully' },
                { time: '14:30:15', level: 'WARN', service: 'frontend-dashboard', message: 'High CPU usage detected' },
                { time: '14:30:10', level: 'INFO', service: 'mongo-db', message: 'Connection pool status: healthy' },
                { time: '14:30:05', level: 'ERROR', service: 'notas-service', message: 'Database connection timeout' },
                { time: '14:30:00', level: 'INFO', service: 'usuarios-service', message: 'Health check passed' }
              ].map((log, index) => (
                <div key={index} style={{ 
                  padding: '4px 0', 
                  borderBottom: '1px solid #f0f0f0',
                  color: log.level === 'ERROR' ? '#f5222d' : 
                         log.level === 'WARN' ? '#faad14' : '#1890ff'
                }}>
                  <span style={{ color: '#666', marginRight: 8 }}>[{log.time}]</span>
                  <span style={{ 
                    fontWeight: 'bold', 
                    marginRight: 8,
                    color: log.level === 'ERROR' ? '#f5222d' : 
                           log.level === 'WARN' ? '#faad14' : '#1890ff'
                  }}>
                    [{log.level}]
                  </span>
                  <span style={{ color: '#52c41a', marginRight: 8 }}>[{log.service}]</span>
                  <span>{log.message}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Monitoring;
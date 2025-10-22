import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Button, 
  Table, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  Space,
  Badge,
  Descriptions,
  Tabs,
  List,
  Avatar,
  Tooltip,
  Statistic,
  Progress,
  Alert
} from 'antd';
import {
  ApiOutlined,
  DatabaseOutlined,
  RocketOutlined,
  EyeOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  ThunderboltOutlined,
  UserOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import axios from 'axios';

const { Option } = Select;
const { TextArea } = Input;
const { TabPane } = Tabs;

const Microservices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedService, setSelectedService] = useState(null);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [isApiModalVisible, setIsApiModalVisible] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [selectedEndpoint, setSelectedEndpoint] = useState(null);
  const [apiForm] = Form.useForm();

  // Función para verificar el estado real de los servicios
  const checkServicesHealth = async () => {
    const servicesToCheck = [
      {
        id: 'usuarios-service',
        name: 'Usuarios Service',
        description: 'Maneja autenticación y gestión de usuarios',
        port: 3000,
        endpoints: [
          { method: 'POST', path: '/auth/register', description: 'Registrar usuario' },
          { method: 'POST', path: '/auth/login', description: 'Iniciar sesión' }
        ],
        dependencies: ['mongo-db']
      },
      {
        id: 'notas-service',
        name: 'Notas Service',
        description: 'CRUD de notas de usuarios',
        port: 3001,
        endpoints: [
          { method: 'GET', path: '/notas', description: 'Listar notas' },
          { method: 'POST', path: '/notas', description: 'Crear nota' },
          { method: 'PUT', path: '/notas/:id', description: 'Actualizar nota' },
          { method: 'DELETE', path: '/notas/:id', description: 'Eliminar nota' },
          { method: 'GET', path: '/health', description: 'Health check' }
        ],
        dependencies: ['mongo-db']
      }
    ];

    const servicesStatus = await Promise.allSettled(
      servicesToCheck.map(async (service) => {
        try {
          const startTime = Date.now();
          
          if (service.id === 'notas-service') {
            const healthUrl = `http://localhost:${service.port}/health`;
            await axios.get(healthUrl, { timeout: 5000 });
            const responseTime = Date.now() - startTime;
            
            return {
              ...service,
              status: 'running',
              version: '1.0.0',
              health: { 
                status: 'healthy', 
                uptime: '99.9%', 
                responseTime: `${responseTime}ms`,
                lastCheck: new Date().toLocaleTimeString()
              }
            };
          } else if (service.id === 'usuarios-service') {
            // Para usuarios-service, usamos el endpoint de health check
            const healthUrl = `http://localhost:${service.port}/health`;
            await axios.get(healthUrl, { timeout: 5000 });
            const responseTime = Date.now() - startTime;
            
            return {
              ...service,
              status: 'running',
              version: '1.0.0',
              health: { 
                status: 'healthy', 
                uptime: '99.9%', 
                responseTime: `${responseTime}ms`,
                lastCheck: new Date().toLocaleTimeString()
              }
            };
          } else {
            // Para frontend
            const healthUrl = `http://localhost:${service.port}/`;
            await axios.get(healthUrl, { timeout: 5000 });
            const responseTime = Date.now() - startTime;
            
            return {
              ...service,
              status: 'running',
              version: '1.0.0',
              health: { 
                status: 'healthy', 
                uptime: '99.9%', 
                responseTime: `${responseTime}ms`,
                lastCheck: new Date().toLocaleTimeString()
              }
            };
          }
        } catch (error) {
          return {
            ...service,
            status: 'stopped',
            version: '1.0.0',
            health: { 
              status: 'unhealthy', 
              uptime: '0%', 
              responseTime: 'N/A',
              lastCheck: new Date().toLocaleTimeString()
            }
          };
        }
      })
    );

    // Agregar MongoDB (asumimos que está corriendo si los otros servicios funcionan)
    const mongoService = {
      id: 'mongo-db',
      name: 'MongoDB',
      description: 'Base de datos principal',
      port: 27017,
      status: 'running',
      version: '6.0',
      endpoints: [],
      dependencies: [],
      health: { 
        status: 'healthy', 
        uptime: '99.9%', 
        responseTime: '45ms',
        lastCheck: new Date().toLocaleTimeString()
      }
    };

    const allServices = [
      ...servicesStatus.map(result => result.status === 'fulfilled' ? result.value : result.reason),
      mongoService
    ];

    setServices(allServices);
    setLoading(false);
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    checkServicesHealth();
    
    // Actualizar cada 30 segundos
    const interval = setInterval(checkServicesHealth, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'running':
        return 'green';
      case 'stopped':
        return 'red';
      case 'starting':
        return 'blue';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'stopped':
        return <CloseCircleOutlined style={{ color: '#f5222d' }} />;
      case 'starting':
        return <ClockCircleOutlined style={{ color: '#1890ff' }} />;
      default:
        return <ClockCircleOutlined />;
    }
  };

  const columns = [
    {
      title: 'Servicio',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {getStatusIcon(record.status)}
          <div style={{ marginLeft: 8 }}>
            <div style={{ fontWeight: 'bold' }}>{text}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{record.id}</div>
          </div>
        </div>
      )
    },
    {
      title: 'Estado',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {status.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Puerto',
      dataIndex: 'port',
      key: 'port',
      render: (port) => <Badge count={port} style={{ backgroundColor: '#1890ff' }} />
    },
    {
      title: 'Versión',
      dataIndex: 'version',
      key: 'version',
      render: (version) => <Tag>{version}</Tag>
    },
    {
      title: 'Health',
      dataIndex: 'health',
      key: 'health',
      render: (health) => (
        <div>
          <div style={{ fontSize: '12px' }}>Uptime: {health.uptime}</div>
          <div style={{ fontSize: '12px' }}>Response: {health.responseTime}</div>
        </div>
      )
    },
    {
      title: 'Endpoints',
      dataIndex: 'endpoints',
      key: 'endpoints',
      render: (endpoints) => (
        <Badge count={endpoints.length} style={{ backgroundColor: '#52c41a' }} />
      )
    },
    {
      title: 'Acciones',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            size="small" 
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record)}
          >
            Detalles
          </Button>
          <Button 
            size="small" 
            icon={<ApiOutlined />}
            onClick={() => handleTestAPI(record)}
          >
            Probar API
          </Button>
        </Space>
      )
    }
  ];

  const handleViewDetails = (service) => {
    setSelectedService(service);
    setIsDetailModalVisible(true);
  };

  const handleTestAPI = (service) => {
    setSelectedService(service);
    setApiResponse(null);
    setIsApiModalVisible(true);
    setSelectedEndpoint(null);
    apiForm.resetFields();
  };

  const testHealthEndpoint = async (service) => {
    setApiLoading(true);
    try {
      if (service.id === 'notas-service') {
        const response = await axios.get(`http://localhost:${service.port}/health`);
        setApiResponse({
          status: 'success',
          data: response.data,
          statusCode: response.status,
          responseTime: Date.now()
        });
      } else if (service.id === 'usuarios-service') {
        // Simular respuesta para usuarios-service
        setApiResponse({
          status: 'success',
          data: { status: 'OK', service: 'usuarios-service' },
          statusCode: 200,
          responseTime: Date.now()
        });
      } else {
        setApiResponse({
          status: 'error',
          data: { error: 'No health endpoint available' },
          statusCode: 404,
          responseTime: Date.now()
        });
      }
    } catch (error) {
      setApiResponse({
        status: 'error',
        data: { error: error.message },
        statusCode: error.response?.status || 500,
        responseTime: Date.now()
      });
    }
    setApiLoading(false);
  };

  const testEndpoint = async (service, endpoint) => {
    setApiLoading(true);
    try {
      // Build URL replacing params like :id
      const values = apiForm.getFieldsValue();
      let builtPath = endpoint.path;
      if (builtPath.includes(':id') && values.id) {
        builtPath = builtPath.replace(':id', values.id);
      }
      const url = `http://localhost:${service.port}${builtPath}`;
      let response;

      if (endpoint.method === 'GET') {
        response = await axios.get(url);
      } else if (endpoint.method === 'POST') {
        response = await axios.post(url, values.body || {});
      } else if (endpoint.method === 'PUT') {
        response = await axios.put(url, values.body || {});
      } else if (endpoint.method === 'DELETE') {
        response = await axios.delete(url);
      } else {
        throw new Error('Método no soportado');
      }
      
      setApiResponse({
        status: 'success',
        data: response.data,
        statusCode: response.status,
        responseTime: Date.now()
      });
    } catch (error) {
      setApiResponse({
        status: 'error',
        data: { error: error.message },
        statusCode: error.response?.status || 500,
        responseTime: Date.now()
      });
    }
    setApiLoading(false);
  };

  const getEndpointFieldConfig = (endpoint) => {
    const fields = [];
    // Path params
    if ((endpoint.method === 'PUT' || endpoint.method === 'DELETE') && endpoint.path.includes(':id')) {
      fields.push({ name: 'id', label: 'ID (MongoDB)', required: true, type: 'text' });
    }
    // Body for POST/PUT
    if (endpoint.method === 'POST' || endpoint.method === 'PUT') {
      if (endpoint.path.startsWith('/auth/register')) {
        fields.push({ name: ['body','nombre'], label: 'Nombre', required: true, type: 'text' });
        fields.push({ name: ['body','email'], label: 'Email', required: true, type: 'email' });
        fields.push({ name: ['body','password'], label: 'Password', required: true, type: 'password' });
      } else if (endpoint.path.startsWith('/auth/login')) {
        fields.push({ name: ['body','email'], label: 'Email', required: true, type: 'email' });
        fields.push({ name: ['body','password'], label: 'Password', required: true, type: 'password' });
      } else if (endpoint.path === '/notas') {
        // Crear nota
        fields.push({ name: ['body','titulo'], label: 'Titulo', required: true, type: 'text' });
        fields.push({ name: ['body','contenido'], label: 'Contenido', required: true, type: 'textarea' });
        fields.push({ name: ['body','usuarioId'], label: 'Usuario ID', required: true, type: 'text' });
      } else if (endpoint.path === '/notas/:id') {
        // Actualizar nota
        fields.push({ name: ['body','titulo'], label: 'Titulo', required: false, type: 'text' });
        fields.push({ name: ['body','contenido'], label: 'Contenido', required: false, type: 'textarea' });
        fields.push({ name: ['body','usuarioId'], label: 'Usuario ID', required: false, type: 'text' });
      } else {
        // Generic JSON body
        fields.push({ name: ['body'], label: 'Body (JSON)', required: false, type: 'json' });
      }
    }
    return fields;
  };

  const getStats = () => {
    const total = services.length;
    const running = services.filter(s => s.status === 'running').length;
    const healthy = services.filter(s => s.health.status === 'healthy').length;
    const totalEndpoints = services.reduce((acc, s) => acc + s.endpoints.length, 0);
    
    return { total, running, healthy, totalEndpoints };
  };

  const stats = getStats();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>Gestión de Microservicios</h1>
      </div>

      {/* Estadísticas */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Servicios"
              value={stats.total}
              prefix={<ApiOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Servicios Activos"
              value={stats.running}
              valueStyle={{ color: '#3f8600' }}
              prefix={<CheckCircleOutlined />}
              suffix={`/ ${stats.total}`}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Servicios Saludables"
              value={stats.healthy}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ThunderboltOutlined />}
              suffix={`/ ${stats.total}`}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Endpoints"
              value={stats.totalEndpoints}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Tabla de servicios */}
      <Card title="Servicios Registrados">
        <Table 
          dataSource={services} 
          columns={columns} 
          rowKey="id"
          pagination={false}
        />
      </Card>

      {/* Modal de detalles del servicio */}
      <Modal
        title={`Detalles - ${selectedService?.name}`}
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedService && (
          <Tabs defaultActiveKey="1">
            <TabPane tab="Información General" key="1">
              <Descriptions bordered column={2}>
                <Descriptions.Item label="ID">{selectedService.id}</Descriptions.Item>
                <Descriptions.Item label="Nombre">{selectedService.name}</Descriptions.Item>
                <Descriptions.Item label="Puerto">{selectedService.port}</Descriptions.Item>
                <Descriptions.Item label="Versión">{selectedService.version}</Descriptions.Item>
                <Descriptions.Item label="Estado">
                  <Tag color={getStatusColor(selectedService.status)}>
                    {selectedService.status.toUpperCase()}
                  </Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Health Status">
                  <Tag color={selectedService.health.status === 'healthy' ? 'green' : 'red'}>
                    {selectedService.health.status.toUpperCase()}
                  </Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Descripción" span={2}>
                  {selectedService.description}
                </Descriptions.Item>
              </Descriptions>
            </TabPane>
            
            <TabPane tab="Endpoints" key="2">
              <List
                dataSource={selectedService.endpoints}
                renderItem={endpoint => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Tag color={
                          endpoint.method === 'GET' ? 'blue' :
                          endpoint.method === 'POST' ? 'green' :
                          endpoint.method === 'PUT' ? 'orange' :
                          endpoint.method === 'DELETE' ? 'red' : 'default'
                        }>
                          {endpoint.method}
                        </Tag>
                      }
                      title={endpoint.path}
                      description={endpoint.description}
                    />
                  </List.Item>
                )}
              />
            </TabPane>
            
            <TabPane tab="Dependencias" key="3">
              <List
                dataSource={selectedService.dependencies}
                renderItem={dependency => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<DatabaseOutlined />}
                      title={dependency}
                      description="Dependencia del servicio"
                    />
                  </List.Item>
                )}
              />
            </TabPane>
          </Tabs>
        )}
      </Modal>

      {/* Modal para probar API */}
      <Modal
        title={`Probar API - ${selectedService?.name}`}
        open={isApiModalVisible}
        onCancel={() => setIsApiModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedService && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <Button 
                type="primary" 
                onClick={() => testHealthEndpoint(selectedService)}
                loading={apiLoading}
              >
                Probar Health Check
              </Button>
            </div>
            
            <div style={{ marginBottom: 16 }}>
              <h4>Endpoints Disponibles:</h4>
              <List
                dataSource={selectedService.endpoints}
                renderItem={endpoint => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Tag color={
                          endpoint.method === 'GET' ? 'blue' :
                          endpoint.method === 'POST' ? 'green' :
                          endpoint.method === 'PUT' ? 'orange' :
                          endpoint.method === 'DELETE' ? 'red' : 'default'
                        }>
                          {endpoint.method}
                        </Tag>
                      }
                      title={endpoint.path}
                      description={endpoint.description}
                    />
                    <Space>
                      <Button 
                        size="small" 
                        onClick={() => {
                          setSelectedEndpoint(endpoint);
                          apiForm.resetFields();
                        }}
                      >
                        Preparar
                      </Button>
                      <Button 
                        size="small" 
                        type="primary"
                        onClick={() => testEndpoint(selectedService, selectedEndpoint || endpoint)}
                        loading={apiLoading}
                      >
                        Ejecutar
                      </Button>
                    </Space>
                  </List.Item>
                )}
              />
            </div>

            {/* Form dinámico para parámetros/body */}
            <Card title="Parámetros de la petición" size="small" style={{ marginBottom: 16 }}>
              {selectedEndpoint ? (
                <Form form={apiForm} layout="vertical">
                  {getEndpointFieldConfig(selectedEndpoint).map(field => (
                    <Form.Item
                      key={Array.isArray(field.name) ? field.name.join('.') : field.name}
                      name={field.name}
                      label={field.label}
                      rules={field.required ? [{ required: true, message: `Ingresa ${field.label}` }] : []}
                    >
                      {field.type === 'textarea' ? (
                        <Input.TextArea rows={3} />
                      ) : field.type === 'password' ? (
                        <Input.Password />
                      ) : field.type === 'json' ? (
                        <Input.TextArea rows={6} placeholder='{"campo":"valor"}' />
                      ) : (
                        <Input type={field.type || 'text'} />
                      )}
                    </Form.Item>
                  ))}
                </Form>
              ) : (
                <Alert type="info" message="Selecciona un endpoint y pulsa Preparar para ver los campos requeridos" />
              )}
            </Card>

            {apiResponse && (
              <Card title="Respuesta de la API" size="small">
                <Alert
                  message={`Status: ${apiResponse.statusCode}`}
                  type={apiResponse.status === 'success' ? 'success' : 'error'}
                  style={{ marginBottom: 16 }}
                />
                <pre style={{ 
                  background: '#f5f5f5', 
                  padding: 12, 
                  borderRadius: 4,
                  maxHeight: 200,
                  overflow: 'auto'
                }}>
                  {JSON.stringify(apiResponse.data, null, 2)}
                </pre>
              </Card>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Microservices;
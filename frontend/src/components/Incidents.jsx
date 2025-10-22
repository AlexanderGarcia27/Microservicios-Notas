import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Table, 
  Tag, 
  Button, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  Space,
  List,
  Avatar,
  Badge,
  Timeline,
  Tooltip,
  Divider,
  Statistic,
  Progress
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  MessageOutlined,
  UserOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  TeamOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;

const Incidents = () => {
  const [incidents, setIncidents] = useState([
    {
      id: 'INC-001',
      title: 'Database Connection Timeout',
      description: 'MongoDB connection pool exhausted causing service failures',
      status: 'open',
      priority: 'high',
      assignee: 'Juan Pérez',
      reporter: 'María García',
      created: '2024-01-15 10:30:00',
      updated: '2024-01-15 14:20:00',
      service: 'notas-service',
      comments: [
        { id: 1, author: 'Juan Pérez', content: 'Investigating connection pool settings', time: '10:45:00' },
        { id: 2, author: 'María García', content: 'Found the issue - pool size needs to be increased', time: '12:15:00' }
      ]
    },
    {
      id: 'INC-002',
      title: 'High CPU Usage on Frontend',
      description: 'Frontend service consuming excessive CPU resources',
      status: 'in-progress',
      priority: 'medium',
      assignee: 'Carlos López',
      reporter: 'Ana Martínez',
      created: '2024-01-15 09:15:00',
      updated: '2024-01-15 13:45:00',
      service: 'frontend-dashboard',
      comments: [
        { id: 1, author: 'Carlos López', content: 'Monitoring CPU usage patterns', time: '09:30:00' },
        { id: 2, author: 'Ana Martínez', content: 'Need to optimize React rendering', time: '11:00:00' }
      ]
    },
    {
      id: 'INC-003',
      title: 'Authentication Service Down',
      description: 'Users unable to login due to authentication service failure',
      status: 'resolved',
      priority: 'critical',
      assignee: 'Pedro Sánchez',
      reporter: 'Laura Rodríguez',
      created: '2024-01-14 16:20:00',
      updated: '2024-01-15 08:30:00',
      service: 'usuarios-service',
      comments: [
        { id: 1, author: 'Pedro Sánchez', content: 'Restarting authentication service', time: '16:45:00' },
        { id: 2, author: 'Laura Rodríguez', content: 'Service restored, monitoring stability', time: '08:30:00' }
      ]
    }
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [isCommentModalVisible, setIsCommentModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [commentForm] = Form.useForm();

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'red';
      case 'in-progress':
        return 'orange';
      case 'resolved':
        return 'green';
      case 'closed':
        return 'blue';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'red';
      case 'high':
        return 'orange';
      case 'medium':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open':
        return <ExclamationCircleOutlined style={{ color: '#f5222d' }} />;
      case 'in-progress':
        return <ClockCircleOutlined style={{ color: '#faad14' }} />;
      case 'resolved':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'closed':
        return <CheckCircleOutlined style={{ color: '#1890ff' }} />;
      default:
        return <WarningOutlined />;
    }
  };

  const handleChangeStatus = (recordId, newStatus) => {
    setIncidents(prev => prev.map(i => i.id === recordId ? { ...i, status: newStatus, updated: moment().format('YYYY-MM-DD HH:mm:ss') } : i));
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>
    },
    {
      title: 'Título',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 'bold' }}>{text}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>{record.service}</div>
        </div>
      )
    },
    {
      title: 'Estado',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => (
        <Select 
          size="small" 
          value={record.status}
          style={{ width: 140 }}
          onChange={(value) => handleChangeStatus(record.id, value)}
        >
          <Option value="open">Abierta</Option>
          <Option value="in-progress">En Progreso</Option>
          <Option value="resolved">Resuelta</Option>
          <Option value="closed">Cerrada</Option>
        </Select>
      )
    },
    {
      title: 'Prioridad',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => (
        <Tag color={getPriorityColor(priority)}>
          {priority.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Asignado',
      dataIndex: 'assignee',
      key: 'assignee',
      render: (assignee) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Avatar size="small" icon={<UserOutlined />} style={{ marginRight: 8 }} />
          {assignee}
        </div>
      )
    },
    {
      title: 'Creado',
      dataIndex: 'created',
      key: 'created',
      render: (created) => moment(created).format('DD/MM/YYYY HH:mm')
    },
    {
      title: 'Acciones',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => handleEditIncident(record)}
          >
            Editar
          </Button>
          <Tag color={getStatusColor(record.status)} icon={getStatusIcon(record.status)}>
            {record.status.toUpperCase()}
          </Tag>
          <Button 
            size="small" 
            icon={<MessageOutlined />}
            onClick={() => handleViewComments(record)}
          >
            Comentarios
          </Button>
        </Space>
      )
    }
  ];

  const handleCreateIncident = () => {
    setSelectedIncident(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditIncident = (incident) => {
    setSelectedIncident(incident);
    form.setFieldsValue(incident);
    setIsModalVisible(true);
  };

  const handleViewComments = (incident) => {
    setSelectedIncident(incident);
    setIsCommentModalVisible(true);
  };

  const handleSaveIncident = (values) => {
    if (selectedIncident) {
      // Editar incidente existente
      const updatedIncidents = incidents.map(incident =>
        incident.id === selectedIncident.id
          ? { ...incident, ...values, updated: moment().format('YYYY-MM-DD HH:mm:ss') }
          : incident
      );
      setIncidents(updatedIncidents);
    } else {
      // Crear nuevo incidente
      const newIncident = {
        id: `INC-${String(incidents.length + 1).padStart(3, '0')}`,
        ...values,
        status: 'open',
        created: moment().format('YYYY-MM-DD HH:mm:ss'),
        updated: moment().format('YYYY-MM-DD HH:mm:ss'),
        comments: []
      };
      setIncidents([...incidents, newIncident]);
    }
    setIsModalVisible(false);
  };

  const handleAddComment = (values) => {
    const newComment = {
      id: Date.now(),
      author: 'Usuario Actual',
      content: values.comment,
      time: moment().format('HH:mm:ss')
    };
    
    const updatedIncidents = incidents.map(incident =>
      incident.id === selectedIncident.id
        ? { ...incident, comments: [...incident.comments, newComment] }
        : incident
    );
    setIncidents(updatedIncidents);
    setIsCommentModalVisible(false);
    commentForm.resetFields();
  };

  const getStats = () => {
    const total = incidents.length;
    const open = incidents.filter(i => i.status === 'open').length;
    const inProgress = incidents.filter(i => i.status === 'in-progress').length;
    const resolved = incidents.filter(i => i.status === 'resolved').length;
    
    return { total, open, inProgress, resolved };
  };

  const stats = getStats();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>Gestión de Incidencias</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateIncident}>
          Crear Incidencia
        </Button>
      </div>

      {/* Estadísticas */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Incidencias"
              value={stats.total}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Abiertas"
              value={stats.open}
              valueStyle={{ color: '#f5222d' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="En Progreso"
              value={stats.inProgress}
              valueStyle={{ color: '#faad14' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Resueltas"
              value={stats.resolved}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Tabla de incidencias */}
      <Card title="Incidencias">
        <Table 
          dataSource={incidents} 
          columns={columns} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* Modal para crear/editar incidencia */}
      <Modal
        title={selectedIncident ? 'Editar Incidencia' : 'Crear Nueva Incidencia'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSaveIncident}>
          <Form.Item
            name="title"
            label="Título"
            rules={[{ required: true, message: 'Por favor ingresa el título' }]}
          >
            <Input placeholder="Título de la incidencia" />
          </Form.Item>
          <Form.Item
            name="description"
            label="Descripción"
            rules={[{ required: true, message: 'Por favor ingresa la descripción' }]}
          >
            <TextArea rows={4} placeholder="Descripción detallada del problema" />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="priority"
                label="Prioridad"
                rules={[{ required: true, message: 'Por favor selecciona la prioridad' }]}
              >
                <Select placeholder="Selecciona prioridad">
                  <Option value="low">Baja</Option>
                  <Option value="medium">Media</Option>
                  <Option value="high">Alta</Option>
                  <Option value="critical">Crítica</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="service"
                label="Servicio"
                rules={[{ required: true, message: 'Por favor selecciona el servicio' }]}
              >
                <Select placeholder="Selecciona servicio">
                  <Option value="usuarios-service">Usuarios Service</Option>
                  <Option value="notas-service">Notas Service</Option>
                  <Option value="frontend-dashboard">Frontend Dashboard</Option>
                  <Option value="mongo-db">MongoDB</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="assignee"
                label="Asignado a"
                rules={[{ required: true, message: 'Por favor selecciona el asignado' }]}
              >
                <Select placeholder="Selecciona asignado">
                  <Option value="Juan Pérez">Juan Pérez</Option>
                  <Option value="María García">María García</Option>
                  <Option value="Carlos López">Carlos López</Option>
                  <Option value="Ana Martínez">Ana Martínez</Option>
                  <Option value="Pedro Sánchez">Pedro Sánchez</Option>
                  <Option value="Laura Rodríguez">Laura Rodríguez</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="reporter"
                label="Reportado por"
                rules={[{ required: true, message: 'Por favor ingresa el reporter' }]}
              >
                <Input placeholder="Nombre del reporter" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {selectedIncident ? 'Actualizar' : 'Crear'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancelar
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal para comentarios */}
      <Modal
        title={`Comentarios - ${selectedIncident?.title}`}
        open={isCommentModalVisible}
        onCancel={() => setIsCommentModalVisible(false)}
        footer={null}
        width={700}
      >
        <div style={{ marginBottom: 16 }}>
          <strong>Descripción:</strong> {selectedIncident?.description}
        </div>
        <Divider />
        
        <div style={{ marginBottom: 16, maxHeight: 300, overflowY: 'auto' }}>
          <Timeline>
            {selectedIncident?.comments.map((comment, index) => (
                <Timeline.Item
                  key={index}
                  dot={<Avatar size="small" icon={<UserOutlined />} />}
                >
                  <div style={{ 
                    background: '#f5f5f5', 
                    padding: '12px', 
                    borderRadius: '6px',
                    marginBottom: '8px'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}>
                      <strong style={{ color: '#1890ff' }}>{comment.author}</strong>
                      <span style={{ fontSize: '12px', color: '#666' }}>{comment.time}</span>
                    </div>
                    <div style={{ color: '#333' }}>{comment.content}</div>
                  </div>
                </Timeline.Item>
            ))}
          </Timeline>
        </div>

        <Form form={commentForm} onFinish={handleAddComment}>
          <Form.Item
            name="comment"
            rules={[{ required: true, message: 'Por favor ingresa un comentario' }]}
          >
            <TextArea rows={3} placeholder="Agregar comentario..." />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" icon={<MessageOutlined />}>
                Agregar Comentario
              </Button>
              <Button onClick={() => setIsCommentModalVisible(false)}>
                Cerrar
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Incidents;
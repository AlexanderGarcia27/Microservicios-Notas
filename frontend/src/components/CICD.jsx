import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Timeline, 
  Progress, 
  Tag, 
  Row, 
  Col, 
  List, 
  Avatar, 
  Modal, 
  Form, 
  Input, 
  Select,
  Space,
  Divider,
  Badge
} from 'antd';
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  RollbackOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  RocketOutlined,
  BranchesOutlined,
  CodeOutlined
} from '@ant-design/icons';

const { Option } = Select;

const CICD = () => {
  const [pipelines, setPipelines] = useState([
    {
      id: 'pipeline-001',
      name: 'Notas Service Pipeline',
      service: 'notas-service',
      status: 'success',
      duration: '2m 15s',
      stages: [
        { name: 'Build', status: 'success', duration: '45s' },
        { name: 'Test', status: 'success', duration: '30s' },
        { name: 'Security Scan', status: 'success', duration: '20s' },
        { name: 'Deploy', status: 'success', duration: '40s' }
      ],
      lastRun: '2 minutes ago',
      branch: 'main'
    },
    {
      id: 'pipeline-002',
      name: 'Usuarios Service Pipeline',
      service: 'usuarios-service',
      status: 'running',
      duration: '1m 30s',
      stages: [
        { name: 'Build', status: 'success', duration: '35s' },
        { name: 'Test', status: 'success', duration: '25s' },
        { name: 'Security Scan', status: 'running', duration: '15s' },
        { name: 'Deploy', status: 'pending', duration: '0s' }
      ],
      lastRun: 'now',
      branch: 'feature/auth'
    },
    {
      id: 'pipeline-003',
      name: 'Frontend Pipeline',
      service: 'frontend',
      status: 'failed',
      duration: '0m 45s',
      stages: [
        { name: 'Build', status: 'success', duration: '30s' },
        { name: 'Test', status: 'failed', duration: '15s' },
        { name: 'Security Scan', status: 'pending', duration: '0s' },
        { name: 'Deploy', status: 'pending', duration: '0s' }
      ],
      lastRun: '5 minutes ago',
      branch: 'develop'
    }
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPipeline, setSelectedPipeline] = useState(null);
  const [form] = Form.useForm();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
      case 'running':
        return <ClockCircleOutlined style={{ color: '#1890ff' }} />;
      case 'failed':
        return <CloseCircleOutlined style={{ color: '#f5222d' }} />;
      case 'pending':
        return <ClockCircleOutlined style={{ color: '#faad14' }} />;
      default:
        return <ClockCircleOutlined />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'green';
      case 'running':
        return 'blue';
      case 'failed':
        return 'red';
      case 'pending':
        return 'orange';
      default:
        return 'default';
    }
  };

  const handleRunPipeline = (pipelineId) => {
    const updatedPipelines = pipelines.map(pipeline => 
      pipeline.id === pipelineId 
        ? { ...pipeline, status: 'running', lastRun: 'now' }
        : pipeline
    );
    setPipelines(updatedPipelines);
  };

  const handlePausePipeline = (pipelineId) => {
    const updatedPipelines = pipelines.map(pipeline => 
      pipeline.id === pipelineId 
        ? { ...pipeline, status: 'paused' }
        : pipeline
    );
    setPipelines(updatedPipelines);
  };

  const handleRollback = (pipelineId) => {
    Modal.confirm({
      title: 'Confirmar Rollback',
      content: '¿Estás seguro de que quieres hacer rollback a la versión anterior?',
      onOk() {
        const updatedPipelines = pipelines.map(pipeline => 
          pipeline.id === pipelineId 
            ? { ...pipeline, status: 'rollback', lastRun: 'now' }
            : pipeline
        );
        setPipelines(updatedPipelines);
      },
    });
  };

  const showCreatePipeline = () => {
    setSelectedPipeline(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleCreatePipeline = (values) => {
    const newPipeline = {
      id: `pipeline-${Date.now()}`,
      ...values,
      status: 'pending',
      duration: '0m 0s',
      stages: [
        { name: 'Build', status: 'pending', duration: '0s' },
        { name: 'Test', status: 'pending', duration: '0s' },
        { name: 'Security Scan', status: 'pending', duration: '0s' },
        { name: 'Deploy', status: 'pending', duration: '0s' }
      ],
      lastRun: 'never',
      branch: 'main'
    };
    setPipelines([...pipelines, newPipeline]);
    setIsModalVisible(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>CI/CD Pipeline Management</h1>
        <Button type="primary" icon={<RocketOutlined />} onClick={showCreatePipeline}>
          Crear Pipeline
        </Button>
      </div>

      {/* Resumen de Pipelines */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <RocketOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>{pipelines.length}</div>
              <div style={{ color: '#666' }}>Pipelines Totales</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CheckCircleOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>
                {pipelines.filter(p => p.status === 'success').length}
              </div>
              <div style={{ color: '#666' }}>Exitosos</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <ClockCircleOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>
                {pipelines.filter(p => p.status === 'running').length}
              </div>
              <div style={{ color: '#666' }}>Ejecutándose</div>
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CloseCircleOutlined style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
              <div style={{ fontSize: 24, fontWeight: 'bold' }}>
                {pipelines.filter(p => p.status === 'failed').length}
              </div>
              <div style={{ color: '#666' }}>Fallidos</div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Lista de Pipelines */}
      <Row gutter={16}>
        {pipelines.map((pipeline) => (
          <Col span={24} key={pipeline.id} style={{ marginBottom: 16 }}>
            <Card 
              title={
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <CodeOutlined style={{ marginRight: 8 }} />
                    {pipeline.name}
                    <Tag color={getStatusColor(pipeline.status)} style={{ marginLeft: 8 }}>
                      {pipeline.status.toUpperCase()}
                    </Tag>
                  </div>
                  <Space>
                    <Button 
                      type="primary" 
                      size="small" 
                      icon={<PlayCircleOutlined />}
                      onClick={() => handleRunPipeline(pipeline.id)}
                      disabled={pipeline.status === 'running'}
                    >
                      Ejecutar
                    </Button>
                    <Button 
                      size="small" 
                      icon={<PauseCircleOutlined />}
                      onClick={() => handlePausePipeline(pipeline.id)}
                      disabled={pipeline.status !== 'running'}
                    >
                      Pausar
                    </Button>
                    <Button 
                      size="small" 
                      danger
                      icon={<RollbackOutlined />}
                      onClick={() => handleRollback(pipeline.id)}
                    >
                      Rollback
                    </Button>
                  </Space>
                </div>
              }
            >
              <Row gutter={16}>
                <Col span={16}>
                  <div style={{ marginBottom: 16 }}>
                    <strong>Servicio:</strong> {pipeline.service} | 
                    <strong> Branch:</strong> <BranchesOutlined /> {pipeline.branch} | 
                    <strong> Última ejecución:</strong> {pipeline.lastRun} | 
                    <strong> Duración:</strong> {pipeline.duration}
                  </div>
                  
                  <Timeline>
                    {pipeline.stages.map((stage, index) => (
                      <Timeline.Item
                        key={index}
                        dot={getStatusIcon(stage.status)}
                        color={getStatusColor(stage.status)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span><strong>{stage.name}</strong></span>
                          <div>
                            <Tag color={getStatusColor(stage.status)}>{stage.status}</Tag>
                            <span style={{ marginLeft: 8, color: '#666' }}>{stage.duration}</span>
                          </div>
                        </div>
                        {stage.status === 'running' && (
                          <Progress percent={75} size="small" style={{ marginTop: 4 }} />
                        )}
                      </Timeline.Item>
                    ))}
                  </Timeline>
                </Col>
                <Col span={8}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>
                      {getStatusIcon(pipeline.status)}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>
                      {pipeline.service}
                    </div>
                    <Badge 
                      status={pipeline.status === 'success' ? 'success' : 
                             pipeline.status === 'running' ? 'processing' : 
                             pipeline.status === 'failed' ? 'error' : 'default'} 
                      text={pipeline.status.toUpperCase()} 
                    />
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal para crear pipeline */}
      <Modal
        title="Crear Nuevo Pipeline"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleCreatePipeline}>
          <Form.Item
            name="name"
            label="Nombre del Pipeline"
            rules={[{ required: true, message: 'Por favor ingresa el nombre del pipeline' }]}
          >
            <Input placeholder="ej. Mi Service Pipeline" />
          </Form.Item>
          <Form.Item
            name="service"
            label="Servicio"
            rules={[{ required: true, message: 'Por favor selecciona el servicio' }]}
          >
            <Select placeholder="Selecciona un servicio">
              <Option value="notas-service">Notas Service</Option>
              <Option value="usuarios-service">Usuarios Service</Option>
              <Option value="frontend">Frontend Dashboard</Option>
              <Option value="api-gateway">API Gateway</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="branch"
            label="Branch"
            rules={[{ required: true, message: 'Por favor ingresa el branch' }]}
          >
            <Input placeholder="main" />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Crear Pipeline
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancelar
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CICD;
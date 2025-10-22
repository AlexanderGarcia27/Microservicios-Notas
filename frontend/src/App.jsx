import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined,
  RocketOutlined,
  MonitorOutlined,
  AlertOutlined,
  ApiOutlined
} from '@ant-design/icons';
import Dashboard from './components/Dashboard';
import CICD from './components/CICD';
import Monitoring from './components/Monitoring';
import Incidents from './components/Incidents';
import Microservices from './components/Microservices';
import './App.css';

const { Header, Sider, Content } = Layout;

function AppContent() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/cicd',
      icon: <RocketOutlined />,
      label: 'CI/CD',
    },
    {
      key: '/monitoring',
      icon: <MonitorOutlined />,
      label: 'Monitoreo',
    },
    {
      key: '/incidents',
      icon: <AlertOutlined />,
      label: 'Incidencias',
    },
    {
      key: '/microservices',
      icon: <ApiOutlined />,
      label: 'Microservicios',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={setCollapsed}
        theme="dark"
      >
        <div style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.3)',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {collapsed ? 'MS' : 'MicroServices'}
        </div>
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          mode="inline"
          items={menuItems}
          onClick={({ key }) => {
            navigate(key);
          }}
        />
      </Sider>
      <Layout>
        <Header className="dashboard-header" style={{ padding: '0 24px' }}>
          <h2 style={{ color: 'white', margin: 0, lineHeight: '64px' }}>
            Microservices Management Dashboard
          </h2>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', borderRadius: 8 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cicd" element={<CICD />} />
            <Route path="/monitoring" element={<Monitoring />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/microservices" element={<Microservices />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
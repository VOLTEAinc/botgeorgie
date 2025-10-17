import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Layout } from 'antd';
import { ConfigProvider, theme } from 'antd';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Pages
import Dashboard from './pages/Dashboard';
import Trading from './pages/Trading';
import Portfolio from './pages/Portfolio';
import Strategies from './pages/Strategies';
import RiskManagement from './pages/RiskManagement';
import Settings from './pages/Settings';

// Styles
import './styles/App.css';

const { Content } = Layout;
const queryClient = new QueryClient();

const App: React.FC = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: '#1890ff',
            colorBgContainer: darkMode ? '#1f1f1f' : '#ffffff',
          },
        }}
      >
        <Router>
          <Layout style={{ minHeight: '100vh' }}>
            <Sidebar collapsed={collapsed} />
            <Layout>
              <Header 
                collapsed={collapsed}
                onToggle={() => setCollapsed(!collapsed)}
                darkMode={darkMode}
                onThemeChange={() => setDarkMode(!darkMode)}
              />
              <Content style={{ 
                margin: '24px 16px', 
                padding: 24, 
                minHeight: 280,
                background: darkMode ? '#1f1f1f' : '#f0f2f5'
              }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/trading" element={<Trading />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/strategies" element={<Strategies />} />
                  <Route path="/risk" element={<RiskManagement />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </Content>
            </Layout>
          </Layout>
        </Router>
      </ConfigProvider>
    </QueryClientProvider>
  );
};

export default App;

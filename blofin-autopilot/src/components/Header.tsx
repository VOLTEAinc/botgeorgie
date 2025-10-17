import React from 'react';
import { Layout, Button, Switch, Space, Typography, Badge } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  MoonOutlined,
  SunOutlined
} from '@ant-design/icons';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
  darkMode: boolean;
  onThemeChange: () => void;
}

const Header: React.FC<HeaderProps> = ({
  collapsed,
  onToggle,
  darkMode,
  onThemeChange
}) => {
  return (
    <AntHeader className="app-header">
      <div className="app-header-left">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggle}
          style={{ fontSize: '16px', width: 64, height: 64 }}
        />
        <div>
          <Text strong style={{ fontSize: '16px' }}>
            BloFin Autopilot
          </Text>
          <div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              Advanced Trading System
            </Text>
          </div>
        </div>
      </div>

      <div className="app-header-right">
        <Space size="middle">
          {/* Theme Toggle */}
          <Space>
            <SunOutlined />
            <Switch
              checked={darkMode}
              onChange={onThemeChange}
              size="small"
            />
            <MoonOutlined />
          </Space>

          {/* Notifications */}
          <Badge count={3} size="small">
            <Button
              type="text"
              icon={<BellOutlined />}
              style={{ fontSize: '16px' }}
            />
          </Badge>

          {/* User Profile */}
          <Button
            type="text"
            icon={<UserOutlined />}
            style={{ fontSize: '16px' }}
          >
            Profile
          </Button>

          {/* Connection Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#52c41a',
              }}
            />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              Connected
            </Text>
          </div>
        </Space>
      </div>
    </AntHeader>
  );
};

export default Header;

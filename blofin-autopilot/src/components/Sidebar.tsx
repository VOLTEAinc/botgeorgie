import React from 'react';
import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  TradingViewOutlined,
  PieChartOutlined,
  RobotOutlined,
  ShieldCheckOutlined,
  SettingOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined className="menu-item-icon" />,
      label: <Link to="/">Dashboard</Link>,
    },
    {
      key: '/trading',
      icon: <TradingViewOutlined className="menu-item-icon" />,
      label: <Link to="/trading">Trading</Link>,
    },
    {
      key: '/portfolio',
      icon: <PieChartOutlined className="menu-item-icon" />,
      label: <Link to="/portfolio">Portfolio</Link>,
    },
    {
      key: '/strategies',
      icon: <RobotOutlined className="menu-item-icon" />,
      label: <Link to="/strategies">Strategies</Link>,
    },
    {
      key: '/risk',
      icon: <ShieldCheckOutlined className="menu-item-icon" />,
      label: <Link to="/risk">Risk Management</Link>,
    },
    {
      key: '/settings',
      icon: <SettingOutlined className="menu-item-icon" />,
      label: <Link to="/settings">Settings</Link>,
    },
  ];

  return (
    <Sider 
      trigger={null} 
      collapsible 
      collapsed={collapsed}
      className="sidebar"
      theme="dark"
    >
      <div className="sidebar-logo">
        {collapsed ? (
          <ThunderboltOutlined style={{ fontSize: '24px' }} />
        ) : (
          <>
            <ThunderboltOutlined style={{ marginRight: '8px' }} />
            BloFin Autopilot
          </>
        )}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
};

export default Sidebar;

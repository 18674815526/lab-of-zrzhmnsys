import { Layout, Menu, Card, Descriptions } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const Profile = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: '仪表盘',
      onClick: () => navigate('/dashboard'),
    },
    {
      key: 'services',
      icon: <ShoppingOutlined />,
      label: '服务管理',
      onClick: () => navigate('/services'),
    },
    {
      key: 'orders',
      icon: <FileTextOutlined />,
      label: '订单管理',
      onClick: () => navigate('/orders'),
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => navigate('/profile'),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider>
        <div style={{ height: 32, margin: 16, color: 'white', textAlign: 'center' }}>
          无人机租赁平台
        </div>
        <Menu theme="dark" defaultSelectedKeys={['profile']} mode="inline" items={menuItems} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <h2 style={{ marginLeft: 24 }}>个人中心</h2>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          <Card title="用户信息">
            <Descriptions column={1}>
              <Descriptions.Item label="姓名">张三</Descriptions.Item>
              <Descriptions.Item label="邮箱">zhangsan@example.com</Descriptions.Item>
              <Descriptions.Item label="电话">13800138000</Descriptions.Item>
              <Descriptions.Item label="角色">服务提供者</Descriptions.Item>
              <Descriptions.Item label="公司名称">无人机科技有限公司</Descriptions.Item>
            </Descriptions>
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Profile;

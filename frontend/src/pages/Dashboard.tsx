import { Layout, Menu, Card, Row, Col, Statistic } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const Dashboard = () => {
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
        <Menu theme="dark" defaultSelectedKeys={['dashboard']} mode="inline" items={menuItems} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <h2 style={{ marginLeft: 24 }}>仪表盘</h2>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          <Row gutter={16}>
            <Col span={6}>
              <Card>
                <Statistic title="总服务数" value={12} />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="总订单数" value={28} />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="进行中订单" value={5} />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic title="总收入" value={85600} prefix="¥" />
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboard;

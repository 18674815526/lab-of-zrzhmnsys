import { Layout, Menu, Table, Tag, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const Services = () => {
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

  const columns = [
    {
      title: '服务名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '服务类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap: Record<string, string> = {
          lifting: '吊运',
          mapping: '测绘',
          crop_protection: '植保',
          photography: '航拍',
        };
        return typeMap[type] || type;
      },
    },
    {
      title: '价格（元/小时）',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          available: { text: '可用', color: 'green' },
          unavailable: { text: '不可用', color: 'red' },
          in_service: { text: '服务中', color: 'blue' },
        };
        const s = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={s.color}>{s.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <>
          <Button type="link">编辑</Button>
          <Button type="link" danger>删除</Button>
        </>
      ),
    },
  ];

  const dataSource = [
    {
      key: '1',
      name: 'DJI Mavic 3 航拍服务',
      type: 'photography',
      price: 500,
      status: 'available',
    },
    {
      key: '2',
      name: '大疆精灵测绘服务',
      type: 'mapping',
      price: 800,
      status: 'available',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider>
        <div style={{ height: 32, margin: 16, color: 'white', textAlign: 'center' }}>
          无人机租赁平台
        </div>
        <Menu theme="dark" defaultSelectedKeys={['services']} mode="inline" items={menuItems} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <h2 style={{ marginLeft: 24 }}>服务管理</h2>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          <Button type="primary" style={{ marginBottom: 16 }}>
            添加新服务
          </Button>
          <Table columns={columns} dataSource={dataSource} />
        </Content>
      </Layout>
    </Layout>
  );
};

export default Services;

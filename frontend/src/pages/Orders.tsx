import { Layout, Menu, Table, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const Orders = () => {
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
      title: '订单编号',
      dataIndex: 'orderNo',
      key: 'orderNo',
    },
    {
      title: '服务名称',
      dataIndex: 'serviceName',
      key: 'serviceName',
    },
    {
      title: '客户',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => `¥${amount}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          pending: { text: '待确认', color: 'orange' },
          confirmed: { text: '已确认', color: 'blue' },
          in_progress: { text: '进行中', color: 'cyan' },
          completed: { text: '已完成', color: 'green' },
          cancelled: { text: '已取消', color: 'red' },
        };
        const s = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={s.color}>{s.text}</Tag>;
      },
    },
  ];

  const dataSource = [
    {
      key: '1',
      orderNo: 'ORD-20240101-001',
      serviceName: 'DJI Mavic 3 航拍服务',
      customer: '张三',
      amount: 2500,
      status: 'confirmed',
    },
    {
      key: '2',
      orderNo: 'ORD-20240101-002',
      serviceName: '大疆精灵测绘服务',
      customer: '李四',
      amount: 4800,
      status: 'in_progress',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider>
        <div style={{ height: 32, margin: 16, color: 'white', textAlign: 'center' }}>
          无人机租赁平台
        </div>
        <Menu theme="dark" defaultSelectedKeys={['orders']} mode="inline" items={menuItems} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: '#fff' }}>
          <h2 style={{ marginLeft: 24 }}>订单管理</h2>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          <Table columns={columns} dataSource={dataSource} />
        </Content>
      </Layout>
    </Layout>
  );
};

export default Orders;

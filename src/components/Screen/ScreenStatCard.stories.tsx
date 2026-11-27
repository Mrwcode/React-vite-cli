import { CloudServerOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenStatCard from './ScreenStatCard';

const meta: Meta<typeof ScreenStatCard> = {
  title: '大屏组件/StatCard',
  component: ScreenStatCard,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: '在线节点',
    value: 268,
    unit: '个',
    delta: 1.2,
    status: 'normal',
    icon: <CloudServerOutlined />,
    footer: '6 个区域',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
};

export const Warning: Story = {
  args: {
    label: '风险指数',
    value: 23.6,
    precision: 1,
    unit: '/100',
    delta: -3.8,
    status: 'warning',
    icon: <SafetyCertificateOutlined />,
    footer: '2 项预警',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
};

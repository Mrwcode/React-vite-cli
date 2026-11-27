import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenTable, { ScreenStatusTag } from './ScreenTable';
import type { ScreenStatus } from './types';

interface DeviceRow {
  id: string;
  orbit: string;
  device: string;
  load: number;
  status: ScreenStatus;
}

const data: DeviceRow[] = [
  { id: 'SAT-1024', orbit: '低轨 A', device: '光学载荷', load: 86, status: 'normal' },
  { id: 'SAT-1088', orbit: '低轨 B', device: '通信阵列', load: 72, status: 'success' },
  { id: 'SAT-1132', orbit: '中轨 C', device: '雷达载荷', load: 94, status: 'warning' },
  { id: 'SAT-1201', orbit: '极地 D', device: '推进单元', load: 91, status: 'critical' },
];

const columns = [
  { title: '编号', dataIndex: 'id', width: 104 } as const,
  { title: '轨道', dataIndex: 'orbit', width: 96 } as const,
  { title: '载荷', dataIndex: 'device' } as const,
  { title: '负载', dataIndex: 'load', width: 80, align: 'right' } as const,
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    align: 'center',
    render: (value: unknown) => <ScreenStatusTag status={value as ScreenStatus} />,
  } as const,
];

const meta: Meta = {
  title: '大屏组件/Table',
  component: ScreenTable,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ScreenTable rowKey='id' columns={columns} data={data} maxHeight={260} />,
  decorators: [
    (Story) => (
      <div style={{ width: 620, padding: 24 }}>
        <Story />
      </div>
    ),
  ],
};

export const Empty: Story = {
  render: () => <ScreenTable rowKey='id' columns={columns} data={[]} maxHeight={260} />,
  decorators: [
    (Story) => (
      <div style={{ width: 620, padding: 24 }}>
        <Story />
      </div>
    ),
  ],
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenPanel from './ScreenPanel';

const meta: Meta<typeof ScreenPanel> = {
  title: '大屏组件/Panel',
  component: ScreenPanel,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 640, height: 360, padding: 24 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '设备运行监测',
    extra: '实时',
    children: <div style={{ height: 220 }} />,
  },
};

export const WithFooter: Story = {
  args: {
    title: '链路负载分析',
    footer: '数据周期：24 小时',
    children: <div style={{ height: 220 }} />,
  },
};

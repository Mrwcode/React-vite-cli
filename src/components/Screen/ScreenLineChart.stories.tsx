import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenLineChart from './ScreenLineChart';

const meta: Meta<typeof ScreenLineChart> = {
  title: '大屏组件/LineChart',
  component: ScreenLineChart,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 760, padding: 24 }}>
      <ScreenLineChart
        xData={['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']}
        series={[
          { name: '计算负载', data: [62, 74, 68, 82, 76, 88, 79] },
          { name: '链路负载', data: [48, 52, 61, 57, 66, 73, 64] },
        ]}
        unit='%'
        height={300}
      />
    </div>
  ),
};

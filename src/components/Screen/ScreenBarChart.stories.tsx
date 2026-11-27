import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenBarChart from './ScreenBarChart';

const meta: Meta<typeof ScreenBarChart> = {
  title: '大屏组件/BarChart',
  component: ScreenBarChart,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 760, padding: 24 }}>
      <ScreenBarChart
        xData={['A区', 'B区', 'C区', 'D区', 'E区', 'F区']}
        series={[
          { name: '下行速率', data: [128, 164, 142, 186, 158, 176] },
          { name: '回传速率', data: [88, 102, 96, 118, 110, 126] },
        ]}
        unit='Mbps'
        height={300}
      />
    </div>
  ),
};

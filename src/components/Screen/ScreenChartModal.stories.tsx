import { useState } from 'react';
import { Button } from 'antd';
import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenChartModal from './ScreenChartModal';

const meta: Meta<typeof ScreenChartModal> = {
  title: '大屏组件/ChartModal',
  component: ScreenChartModal,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 32 }}>
        <Button type='primary' onClick={() => setOpen(true)}>
          打开趋势弹窗
        </Button>
        <ScreenChartModal
          open={open}
          title='SAT-1024 负载趋势'
          chartType='line'
          xData={['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']}
          series={[
            { name: '计算负载', data: [62, 74, 68, 82, 76, 88, 79] },
            { name: '链路负载', data: [48, 52, 61, 57, 66, 73, 64] },
          ]}
          unit='%'
          footer='数据周期：24 小时'
          onClose={() => setOpen(false)}
        />
      </div>
    );
  },
};

export const Bar: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 32 }}>
        <Button type='primary' onClick={() => setOpen(true)}>
          打开对比弹窗
        </Button>
        <ScreenChartModal
          open={open}
          title='区域吞吐对比'
          chartType='bar'
          xData={['A区', 'B区', 'C区', 'D区', 'E区', 'F区']}
          series={[
            { name: '下行速率', data: [128, 164, 142, 186, 158, 176] },
            { name: '回传速率', data: [88, 102, 96, 118, 110, 126] },
          ]}
          unit='Mbps'
          footer='数据周期：24 小时'
          onClose={() => setOpen(false)}
        />
      </div>
    );
  },
};

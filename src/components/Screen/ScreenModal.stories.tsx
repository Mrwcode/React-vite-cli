import { useState } from 'react';
import { Button } from 'antd';
import type { Meta, StoryObj } from '@storybook/react-vite';
import ScreenModal from './ScreenModal';

const meta: Meta<typeof ScreenModal> = {
  title: '大屏组件/Modal',
  component: ScreenModal,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ padding: 32 }}>
        <Button type='primary' onClick={() => setOpen(true)}>
          打开弹窗
        </Button>
        <ScreenModal
          open={open}
          title='设备运行详情'
          onClose={() => setOpen(false)}
          footer='数据周期：24 小时'>
          <div style={{ height: 280, padding: 20 }}>设备运行详情内容</div>
        </ScreenModal>
      </div>
    );
  },
};

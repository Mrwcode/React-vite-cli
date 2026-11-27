import { Button } from 'antd';
import {
  ArrowRightOutlined,
  CloudServerOutlined,
  FundProjectionScreenOutlined,
  LineChartOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScreenBarChart,
  ScreenChartModal,
  ScreenLineChart,
  ScreenPanel,
  ScreenStatCard,
  ScreenStatusTag,
  ScreenTable,
} from '@/components/Screen';
import type { ScreenStatus } from '@/components/Screen';
import styles from './index.module.less';

interface OrbitRow {
  id: string;
  orbit: string;
  device: string;
  load: number;
  delay: number;
  status: ScreenStatus;
}

const orbitRows: OrbitRow[] = [
  { id: 'SAT-1024', orbit: '低轨 A', device: '光学载荷', load: 86, delay: 24, status: 'normal' },
  { id: 'SAT-1088', orbit: '低轨 B', device: '通信阵列', load: 72, delay: 18, status: 'success' },
  { id: 'SAT-1132', orbit: '中轨 C', device: '雷达载荷', load: 94, delay: 46, status: 'warning' },
  { id: 'SAT-1166', orbit: '极地 D', device: '能源模块', load: 63, delay: 12, status: 'success' },
  { id: 'SAT-1201', orbit: '低轨 A', device: '推进单元', load: 91, delay: 38, status: 'critical' },
  { id: 'SAT-1245', orbit: '中轨 C', device: '通信阵列', load: 78, delay: 21, status: 'normal' },
  { id: 'SAT-1288', orbit: '低轨 B', device: '热控模块', load: 69, delay: 16, status: 'success' },
  { id: 'SAT-1310', orbit: '极地 D', device: '光学载荷', load: 82, delay: 28, status: 'warning' },
];

const trendXData = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];
const trendSeries = [
  { name: '计算负载', data: [62, 74, 68, 82, 76, 88, 79] },
  { name: '链路负载', data: [48, 52, 61, 57, 66, 73, 64] },
];

const throughputXData = ['A区', 'B区', 'C区', 'D区', 'E区', 'F区'];
const throughputSeries = [
  { name: '下行速率', data: [128, 164, 142, 186, 158, 176] },
  { name: '回传速率', data: [88, 102, 96, 118, 110, 126] },
];

const ScreenPage = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(() => dayjs().format('YYYY-MM-DD HH:mm:ss'));
  const [activeRow, setActiveRow] = useState<OrbitRow | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(dayjs().format('YYYY-MM-DD HH:mm:ss'));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div>
          <span className={styles.headerSystem}>ORBITAL COMMAND</span>
          <h1>在轨资源运行监测</h1>
        </div>
        <div className={styles.headerMeta}>
          <span className={styles.headerTime}>{currentTime}</span>
          <Button
            icon={<ArrowRightOutlined />}
            onClick={() => {
              navigate('/screen/children');
            }}>
            二级页面
          </Button>
        </div>
      </header>

      <main className={styles.mainGrid}>
        <ScreenPanel title='在轨设备清单' extra={`${orbitRows.length} 台设备`} className={styles.tablePanel}>
          <ScreenTable
            rowKey='id'
            data={orbitRows}
            onRowClick={(row) => setActiveRow(row)}
            columns={[
              { title: '编号', dataIndex: 'id', width: 104 },
              { title: '轨道', dataIndex: 'orbit', width: 92 },
              { title: '载荷', dataIndex: 'device' },
              { title: '负载', dataIndex: 'load', width: 70, align: 'right' },
              { title: '时延', dataIndex: 'delay', width: 70, align: 'right' },
              {
                title: '状态',
                dataIndex: 'status',
                width: 94,
                align: 'center',
                render: (value) => <ScreenStatusTag status={value as ScreenStatus} />,
              },
            ]}
          />
        </ScreenPanel>

        <section className={styles.centerColumn}>
          <div className={styles.metricGrid}>
            <ScreenStatCard
              label='实时链路'
              value={97.8}
              precision={1}
              unit='%'
              delta={2.4}
              status='success'
              icon={<ThunderboltOutlined />}
              footer='主链路'
            />
            <ScreenStatCard
              label='在线节点'
              value={268}
              unit='个'
              delta={1.2}
              icon={<CloudServerOutlined />}
              footer='6 个区域'
            />
            <ScreenStatCard
              label='风险指数'
              value={23.6}
              precision={1}
              unit='/100'
              delta={-3.8}
              status='warning'
              icon={<SafetyCertificateOutlined />}
              footer='2 项预警'
            />
            <ScreenStatCard
              label='平均时延'
              value={18.4}
              precision={1}
              unit='ms'
              delta={-1.6}
              status='normal'
              icon={<FundProjectionScreenOutlined />}
              footer='区域内均值'
            />
          </div>

          <ScreenPanel
            title='系统负载趋势'
            className={styles.trendPanel}
            extra={
              <Button
                size='small'
                icon={<LineChartOutlined />}
                onClick={() => setActiveRow(orbitRows[0])}>
                趋势详情
              </Button>
            }>
            <ScreenLineChart xData={trendXData} series={trendSeries} unit='%' height={306} />
          </ScreenPanel>
        </section>

        <section className={styles.rightColumn}>
          <div className={styles.rightMetricGrid}>
            <ScreenStatCard label='今日告警' value={12} unit='条' status='critical' delta={4.2} footer='待处理 3 条' />
            <ScreenStatCard label='数据吞吐' value={1.86} precision={2} unit='TB' status='success' delta={6.8} />
          </div>
          <ScreenPanel title='区域吞吐对比' className={styles.barPanel}>
            <ScreenBarChart xData={throughputXData} series={throughputSeries} unit='Mbps' height={284} />
          </ScreenPanel>
        </section>
      </main>

      <ScreenChartModal
        open={activeRow !== null}
        title={activeRow ? `${activeRow.id} 负载趋势` : ''}
        chartType='line'
        xData={trendXData}
        series={trendSeries}
        unit='%'
        onClose={() => setActiveRow(null)}
        footer='数据周期：24 小时'
      />
    </div>
  );
};

export default ScreenPage;

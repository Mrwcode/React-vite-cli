import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ChartCanvasProps } from './types';
import styles from './index.module.less';

const ChartCanvas = ({ option, height = 300, className }: ChartCanvasProps) => {
  const chartElementRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<echarts.ECharts | undefined>(undefined);

  useEffect(() => {
    const chartElement = chartElementRef.current;
    if (!chartElement) {
      return;
    }

    const chart = echarts.init(chartElement);
    chartInstanceRef.current = chart;

    const observer = new ResizeObserver(() => {
      chart.resize();
    });
    observer.observe(chartElement);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartInstanceRef.current = undefined;
    };
  }, []);

  useEffect(() => {
    chartInstanceRef.current?.setOption(option, true);
  }, [option]);

  const canvasClassName = [styles.chartCanvas, className].filter(Boolean).join(' ');

  return <div ref={chartElementRef} className={canvasClassName} style={{ height }} />;
};

export default ChartCanvas;

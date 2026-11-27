import { useMemo } from 'react';
import * as echarts from 'echarts';
import ChartCanvas from './ChartCanvas';
import type { ScreenBarChartProps } from './types';

const defaultColors = ['#5bf0e1', '#ffc857', '#8ad8ff'];

const ScreenBarChart = ({
  xData,
  series,
  unit = '',
  colors = defaultColors,
  height = 300,
  className,
}: ScreenBarChartProps) => {
  const option = useMemo(() => {
    const barSeries: echarts.BarSeriesOption[] = series.map((item, index) => {
      const color = colors[index % colors.length];

      return {
        name: item.name,
        type: 'bar',
        barWidth: 14,
        data: item.data,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color },
            { offset: 1, color: 'rgba(5, 26, 33, 0.2)' },
          ]),
        },
        showBackground: true,
        backgroundStyle: {
          color: 'rgba(91, 240, 225, 0.08)',
        },
      };
    });

    const option: echarts.EChartsOption = {
      color: colors,
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(91, 240, 225, 0.1)',
          },
        },
        backgroundColor: 'rgba(5, 26, 33, 0.94)',
        borderColor: 'rgba(91, 240, 225, 0.55)',
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: '#dffaf7',
          fontSize: 12,
        },
      },
      legend: {
        show: series.length > 1,
        top: 2,
        right: 8,
        itemWidth: 12,
        itemHeight: 8,
        textStyle: {
          color: '#a6d8d6',
          fontSize: 12,
        },
      },
      grid: {
        top: 36,
        left: 14,
        right: 18,
        bottom: 8,
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: xData,
        axisLine: {
          lineStyle: {
            color: 'rgba(91, 240, 225, 0.32)',
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#8fb6b7',
          fontSize: 11,
        },
      },
      yAxis: {
        type: 'value',
        name: unit,
        nameTextStyle: {
          color: '#8fb6b7',
          fontSize: 11,
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: 'rgba(91, 240, 225, 0.2)',
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#8fb6b7',
          fontSize: 11,
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(91, 240, 225, 0.12)',
          },
        },
      },
      series: barSeries,
    };

    return option;
  }, [colors, series, unit, xData]);

  return <ChartCanvas option={option} height={height} className={className} />;
};

export default ScreenBarChart;

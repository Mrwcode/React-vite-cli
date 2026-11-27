import { useMemo } from 'react';
import * as echarts from 'echarts';
import ChartCanvas from './ChartCanvas';
import type { ScreenLineChartProps } from './types';

const defaultColors = ['#5bf0e1', '#ffc857', '#8ad8ff'];

const ScreenLineChart = ({
  xData,
  series,
  unit = '',
  smooth = true,
  colors = defaultColors,
  height = 300,
  className,
}: ScreenLineChartProps) => {
  const option = useMemo(() => {
    const lineSeries: echarts.LineSeriesOption[] = series.map((item, index) => {
      const color = colors[index % colors.length];

      return {
        name: item.name,
        type: 'line',
        smooth,
        showSymbol: false,
        symbol: 'circle',
        symbolSize: 7,
        data: item.data,
        lineStyle: {
          width: 2,
          color,
        },
        itemStyle: {
          color,
          borderColor: '#061a22',
          borderWidth: 2,
        },
        areaStyle: {
          opacity: 0.24,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color },
            { offset: 1, color: 'rgba(5, 26, 33, 0)' },
          ]),
        },
      };
    });

    const option: echarts.EChartsOption = {
      color: colors,
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(5, 26, 33, 0.94)',
        borderColor: 'rgba(91, 240, 225, 0.55)',
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: '#dffaf7',
          fontSize: 12,
        },
        axisPointer: {
          lineStyle: {
            color: 'rgba(91, 240, 225, 0.55)',
          },
        },
      },
      legend: {
        show: series.length > 1,
        top: 2,
        right: 8,
        itemWidth: 16,
        itemHeight: 3,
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
        boundaryGap: false,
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
      series: lineSeries,
    };

    return option;
  }, [colors, series, smooth, unit, xData]);

  return <ChartCanvas option={option} height={height} className={className} />;
};

export default ScreenLineChart;

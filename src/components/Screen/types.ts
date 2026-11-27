import type * as echarts from 'echarts';
import type { CSSProperties, ReactNode } from 'react';

export type ScreenStatus = 'normal' | 'success' | 'warning' | 'critical';

export interface ScreenSeriesData {
  name: string;
  data: number[];
}

export interface ScreenPanelProps {
  title?: ReactNode;
  extra?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties;
}

export interface ScreenStatCardProps {
  label: ReactNode;
  value: number | string;
  unit?: string;
  precision?: number;
  delta?: number;
  status?: ScreenStatus;
  icon?: ReactNode;
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface ScreenTableColumn<T> {
  title: ReactNode;
  dataIndex: keyof T;
  width?: number;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T, index: number) => ReactNode;
}

export interface ScreenTableProps<T> {
  columns: Array<ScreenTableColumn<T>>;
  data: T[];
  rowKey: keyof T;
  emptyText?: ReactNode;
  maxHeight?: number;
  onRowClick?: (row: T, index: number) => void;
  className?: string;
}

export interface ScreenModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}

export interface ChartCanvasProps {
  option: echarts.EChartsOption;
  height?: number | string;
  className?: string;
}

export interface ScreenLineChartProps {
  xData: string[];
  series: ScreenSeriesData[];
  unit?: string;
  smooth?: boolean;
  colors?: string[];
  height?: number | string;
  className?: string;
}

export interface ScreenBarChartProps {
  xData: string[];
  series: ScreenSeriesData[];
  unit?: string;
  colors?: string[];
  height?: number | string;
  className?: string;
}

export interface ScreenChartModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  chartType: 'line' | 'bar';
  xData: string[];
  series: ScreenSeriesData[];
  unit?: string;
  footer?: ReactNode;
}

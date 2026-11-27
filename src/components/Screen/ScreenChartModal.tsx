import ScreenBarChart from './ScreenBarChart';
import ScreenLineChart from './ScreenLineChart';
import ScreenModal from './ScreenModal';
import type { ScreenChartModalProps } from './types';
import styles from './index.module.less';

const ScreenChartModal = ({
  open,
  title,
  onClose,
  chartType,
  xData,
  series,
  unit,
  footer,
}: ScreenChartModalProps) => {
  return (
    <ScreenModal open={open} title={title} onClose={onClose} width={820} footer={footer}>
      <div className={styles.chartModalBody}>
        {chartType === 'line' ? (
          <ScreenLineChart xData={xData} series={series} unit={unit} height={360} />
        ) : (
          <ScreenBarChart xData={xData} series={series} unit={unit} height={360} />
        )}
      </div>
    </ScreenModal>
  );
};

export default ScreenChartModal;

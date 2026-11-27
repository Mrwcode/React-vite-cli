import { useEffect, useRef, useState } from 'react';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import type { ScreenStatCardProps } from './types';
import styles from './index.module.less';

const useCountUp = (target: number, precision: number, duration: number) => {
  const [displayValue, setDisplayValue] = useState('0');
  const frameRef = useRef(0);

  useEffect(() => {
    if (!Number.isFinite(target)) {
      const setDirectValue = () => setDisplayValue(target.toFixed(precision));
      frameRef.current = requestAnimationFrame(setDirectValue);
      return () => cancelAnimationFrame(frameRef.current);
    }

    if (duration <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const setDirectValue = () => setDisplayValue(target.toFixed(precision));
      frameRef.current = requestAnimationFrame(setDirectValue);
      return () => cancelAnimationFrame(frameRef.current);
    }

    const startedAt = performance.now();

    const update = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue((target * easedProgress).toFixed(precision));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(update);
      }
    };

    frameRef.current = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frameRef.current);
  }, [target, precision, duration]);

  return displayValue;
};

const ScreenStatCard = ({
  label,
  value,
  unit,
  precision = 0,
  delta,
  status = 'normal',
  icon,
  footer,
  className,
  style,
}: ScreenStatCardProps) => {
  const numericTarget = typeof value === 'number' ? value : 0;
  const animatedValue = useCountUp(numericTarget, precision, 720);
  const displayValue = typeof value === 'number' ? animatedValue : value;
  const statusClassName = styles[`status${status.charAt(0).toUpperCase()}${status.slice(1)}`];
  const cardClassName = [styles.statCard, statusClassName, className].filter(Boolean).join(' ');
  const trendClassName = delta === undefined ? '' : delta >= 0 ? styles.trendUp : styles.trendDown;

  return (
    <article className={cardClassName} style={style}>
      <div className={styles.statLabel}>
        {icon ? <span className={styles.statIcon}>{icon}</span> : null}
        <span>{label}</span>
      </div>
      <div className={styles.statValueRow}>
        <span className={styles.statValue}>{displayValue}</span>
        {unit ? <span className={styles.statUnit}>{unit}</span> : null}
      </div>
      <div className={styles.statMeta}>
        {delta === undefined ? null : (
          <span className={[styles.statTrend, trendClassName].filter(Boolean).join(' ')}>
            {delta >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            <span>{Math.abs(delta).toFixed(precision)}%</span>
          </span>
        )}
        {footer ? <span className={styles.statFooter}>{footer}</span> : null}
      </div>
    </article>
  );
};

export default ScreenStatCard;

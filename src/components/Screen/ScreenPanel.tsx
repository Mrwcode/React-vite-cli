import type { ScreenPanelProps } from './types';
import styles from './index.module.less';

const ScreenPanel = ({
  title,
  extra,
  footer,
  children,
  className,
  bodyClassName,
  style,
}: ScreenPanelProps) => {
  const panelClassName = [styles.panel, className].filter(Boolean).join(' ');
  const bodyClassNameValue = [styles.panelBody, bodyClassName].filter(Boolean).join(' ');

  return (
    <section className={panelClassName} style={style}>
      <span className={styles.panelCornerTopLeft} />
      <span className={styles.panelCornerTopRight} />
      <span className={styles.panelCornerBottomLeft} />
      <span className={styles.panelCornerBottomRight} />
      {title || extra ? (
        <header className={styles.panelHeader}>
          <div className={styles.panelTitle}>
            <span className={styles.panelTitleMark} />
            <h2>{title}</h2>
          </div>
          {extra ? <div className={styles.panelExtra}>{extra}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassNameValue}>{children}</div>
      {footer ? <footer className={styles.panelFooter}>{footer}</footer> : null}
    </section>
  );
};

export default ScreenPanel;

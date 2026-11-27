import { useEffect, useRef } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import type { ScreenModalProps } from './types';
import styles from './index.module.less';

const ScreenModal = ({ open, title, onClose, children, footer, width = 760 }: ScreenModalProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className={styles.modalOverlay} onClick={onClose} role='presentation'>
      <section
        className={styles.modalPanel}
        style={{ width }}
        role='dialog'
        aria-modal='true'
        aria-label={typeof title === 'string' ? title : undefined}
        onClick={(event) => event.stopPropagation()}>
        <header className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <span className={styles.modalTitleMark} />
            <h3>{title}</h3>
          </div>
          <button type='button' ref={closeButtonRef} className={styles.modalClose} onClick={onClose}>
            <CloseOutlined />
          </button>
        </header>
        <div className={styles.modalBody}>{children}</div>
        {footer ? <footer className={styles.modalFooter}>{footer}</footer> : null}
      </section>
    </div>
  );
};

export default ScreenModal;

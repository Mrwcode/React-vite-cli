import type { KeyboardEvent, ReactNode } from 'react';
import type { ScreenStatus, ScreenTableColumn, ScreenTableProps } from './types';
import styles from './index.module.less';

const statusText: Record<ScreenStatus, string> = {
  normal: '运行中',
  success: '正常',
  warning: '预警',
  critical: '告警',
};

export const ScreenStatusTag = ({
  status,
  children,
}: {
  status: ScreenStatus;
  children?: ReactNode;
}) => {
  const statusClassName =
    styles[`status${status.charAt(0).toUpperCase()}${status.slice(1)}Tag`];

  return <span className={[styles.statusTag, statusClassName].join(' ')}>{children ?? statusText[status]}</span>;
};

const ScreenTable = <T extends object>({
  columns,
  data,
  rowKey,
  emptyText = '暂无数据',
  maxHeight,
  onRowClick,
  className,
}: ScreenTableProps<T>) => {
  const tableClassName = [styles.tableWrapper, className].filter(Boolean).join(' ');

  const renderCell = (column: ScreenTableColumn<T>, row: T, index: number) => {
    const rawValue = row[column.dataIndex];
    if (column.render) {
      return column.render(rawValue, row, index);
    }
    if (rawValue === null || rawValue === undefined || rawValue === '') {
      return '--';
    }
    return String(rawValue);
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: T, index: number) => {
    if (!onRowClick || (event.key !== 'Enter' && event.key !== ' ')) {
      return;
    }
    event.preventDefault();
    onRowClick(row, index);
  };

  return (
    <div className={tableClassName} style={maxHeight ? { maxHeight } : undefined}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.dataIndex)}
                style={{ width: column.width, textAlign: column.align ?? 'left' }}>
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.tableEmpty}>
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, index) => {
              const key = String(row[rowKey]);
              const rowClass = [styles.tableRow, onRowClick ? styles.tableRowClickable : '']
                .filter(Boolean)
                .join(' ');

              return (
                <tr
                  key={key}
                  className={rowClass}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row, index) : undefined}
                  onKeyDown={(event) => handleRowKeyDown(event, row, index)}>
                  {columns.map((column) => (
                    <td key={String(column.dataIndex)} style={{ textAlign: column.align ?? 'left' }}>
                      {renderCell(column, row, index)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ScreenTable;

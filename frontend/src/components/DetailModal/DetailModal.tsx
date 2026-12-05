import { useState } from 'react';
import { deleteEvent } from '../../api/events';
import type { EventResponse } from '../../types/event';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { CategoryBadge } from '../CategoryBadge/CategoryBadge';
import { formatDateRange, formatTime } from '../../utils/dateUtils';
import styles from './DetailModal.module.css';

interface Props {
  event: EventResponse;
  onClose: () => void;
  onEdit: (event: EventResponse) => void;
  onDeleted: () => void;
}

export function DetailModal({ event, onClose, onEdit, onDeleted }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dateRange = formatDateRange(event.startDate, event.endDate);
  const time = formatTime(event.startTime, event.endTime);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await deleteEvent(event.id);
      onDeleted();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '削除に失敗しました');
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.dialog} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.badges}>
            <CategoryBadge category={event.category} />
            <StatusBadge status={event.status} />
          </div>
          <button className={styles.closeBtn} onClick={onClose} type="button">×</button>
        </div>

        <div className={styles.body}>
          <h2 className={styles.title}>{event.title}</h2>

          <div className={styles.row}>
            <span className={styles.fieldLabel}>日時</span>
            <span className={styles.fieldValue}>
              {dateRange}
              {time !== '終日' && <span className={styles.time}>　{time}</span>}
              {time === '終日' && <span className={styles.allDay}>　終日</span>}
            </span>
          </div>

          {event.description && (
            <div className={styles.row}>
              <span className={styles.fieldLabel}>説明</span>
              <span className={styles.fieldValue}>{event.description}</span>
            </div>
          )}

          {error && <p className={styles.errorMsg}>{error}</p>}
        </div>

        <div className={styles.footer}>
          {confirmDelete ? (
            <div className={styles.confirmDelete}>
              <span className={styles.confirmText}>本当に削除しますか？</span>
              <button className={styles.confirmYesBtn} type="button" onClick={handleDelete} disabled={deleting}>
                {deleting ? '削除中...' : '削除する'}
              </button>
              <button className={styles.cancelBtn} type="button" onClick={() => setConfirmDelete(false)} disabled={deleting}>
                キャンセル
              </button>
            </div>
          ) : (
            <>
              <button className={styles.deleteBtn} type="button" onClick={() => setConfirmDelete(true)}>
                削除
              </button>
              <div className={styles.footerRight}>
                <button className={styles.cancelBtn} type="button" onClick={onClose}>
                  閉じる
                </button>
                <button className={styles.editBtn} type="button" onClick={() => onEdit(event)}>
                  編集
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

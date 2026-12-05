import { useState } from 'react';
import type { FormEvent } from 'react';
import { updateEvent, deleteEvent } from '../../api/events';
import type { EventCategory, EventResponse, EventStatus } from '../../types/event';
import styles from './EditModal.module.css';

interface Props {
  event: EventResponse;
  onClose: () => void;
  onUpdated: () => void;
  onDeleted: () => void;
}

function toTimeInput(t: string | null): string {
  if (!t) return '';
  // "HH:mm:ss" → "HH:mm"
  return t.slice(0, 5);
}

export function EditModal({ event, onClose, onUpdated, onDeleted }: Props) {
  const [title, setTitle] = useState(event.title);
  const [description, setDescription] = useState(event.description ?? '');
  const [startDate, setStartDate] = useState(event.startDate);
  const [endDate, setEndDate] = useState(event.endDate ?? '');
  const [startTime, setStartTime] = useState(toTimeInput(event.startTime));
  const [endTime, setEndTime] = useState(toTimeInput(event.endTime));
  const [status, setStatus] = useState<EventStatus>(event.status);
  const [category, setCategory] = useState<EventCategory>(event.category ?? 'other');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleDelete() {
    setSubmitting(true);
    setError(null);
    try {
      await deleteEvent(event.id);
      onDeleted();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '削除に失敗しました');
      setConfirmDelete(false);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await updateEvent(event.id, {
        title,
        description: description || null,
        startDate,
        endDate: endDate || null,
        startTime: startTime || null,
        endTime: endTime || null,
        status,
        category,
      });
      onUpdated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新に失敗しました');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.dialog} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <span className={styles.title}>スケジュール編集</span>
          <button className={styles.closeBtn} onClick={onClose} type="button">×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className={styles.body}>
            <div className={styles.field}>
              <label className={styles.label}>
                タイトル<span className={styles.required}>*</span>
              </label>
              <input
                className={styles.input}
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                maxLength={100}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>説明</label>
              <textarea
                className={styles.textarea}
                value={description}
                onChange={e => setDescription(e.target.value)}
                maxLength={500}
              />
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>
                  開始日<span className={styles.required}>*</span>
                </label>
                <input
                  className={styles.input}
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>終了日</label>
                <input
                  className={styles.input}
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  min={startDate}
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>開始時刻</label>
                <input
                  className={styles.input}
                  type="time"
                  value={startTime}
                  onChange={e => setStartTime(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>終了時刻</label>
                <input
                  className={styles.input}
                  type="time"
                  value={endTime}
                  onChange={e => setEndTime(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>
                  カテゴリ<span className={styles.required}>*</span>
                </label>
                <select
                  className={styles.select}
                  value={category}
                  onChange={e => setCategory(e.target.value as EventCategory)}
                >
                  <option value="work">仕事</option>
                  <option value="private">プライベート</option>
                  <option value="other">その他</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>
                  ステータス<span className={styles.required}>*</span>
                </label>
                <select
                  className={styles.select}
                  value={status}
                  onChange={e => setStatus(e.target.value as EventStatus)}
                >
                  <option value="planned">予定</option>
                  <option value="in_progress">進行中</option>
                  <option value="completed">完了</option>
                </select>
              </div>
            </div>

            {error && <p className={styles.errorMsg}>{error}</p>}
          </div>

          <div className={styles.footer}>
            {confirmDelete ? (
              <div className={styles.confirmDelete}>
                <span className={styles.confirmText}>本当に削除しますか？</span>
                <button className={styles.confirmYesBtn} type="button" onClick={handleDelete} disabled={submitting}>
                  {submitting ? '削除中...' : '削除する'}
                </button>
                <button className={styles.cancelBtn} type="button" onClick={() => setConfirmDelete(false)} disabled={submitting}>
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
                    キャンセル
                  </button>
                  <button className={styles.submitBtn} type="submit" disabled={submitting}>
                    {submitting ? '保存中...' : '保存'}
                  </button>
                </div>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

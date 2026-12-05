import { useState } from 'react';
import type { EventResponse } from '../../types/event';
import { EventChip } from './EventChip';
import styles from './CalendarCell.module.css';

const MAX_CHIPS = 3;

interface CalendarCellProps {
  dateStr: string | null;
  events: EventResponse[];
  isToday: boolean;
  onEdit: (event: EventResponse) => void;
  onDrop?: (eventId: string, newDate: string) => void;
  onDateClick?: (dateStr: string) => void;
}

export function CalendarCell({ dateStr, events, isToday, onEdit, onDrop, onDateClick }: CalendarCellProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  if (dateStr === null) {
    return <div className={`${styles.cell} ${styles.otherMonth}`} />;
  }

  const day = Number(dateStr.split('-')[2]);
  const visible = events.slice(0, MAX_CHIPS);
  const extra = events.length - MAX_CHIPS;

  return (
    <div
      className={`${styles.cell} ${isToday ? styles.today : ''} ${isDragOver ? styles.dragOver : ''}`}
      onClick={() => onDateClick?.(dateStr)}
      onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={e => {
        e.preventDefault();
        setIsDragOver(false);
        const eventId = e.dataTransfer.getData('eventId');
        if (eventId) onDrop?.(eventId, dateStr);
      }}
    >
      <span className={styles.dateNumber}>{day}</span>
      {visible.map(ev => <EventChip key={ev.id} event={ev} onEdit={onEdit} />)}
      {extra > 0 && <span className={styles.moreLabel}>+{extra} more</span>}
    </div>
  );
}

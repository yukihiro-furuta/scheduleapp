'use client'

import { useState, useEffect } from 'react'
import { useEvents } from '../hooks/useEvents'
import { getCurrentMonth, getPrevMonth, getNextMonth } from '../utils/dateUtils'
import { Header } from '../components/Header/Header'
import { FilterTabs } from '../components/FilterTabs/FilterTabs'
import { CategoryFilterTabs } from '../components/CategoryFilterTabs/CategoryFilterTabs'
import { MonthNav } from '../components/MonthNav/MonthNav'
import { CalendarView } from '../components/CalendarView/CalendarView'
import { ListView } from '../components/ListView/ListView'
import { CreateModal } from '../components/CreateModal/CreateModal'
import { EditModal } from '../components/EditModal/EditModal'
import { DetailModal } from '../components/DetailModal/DetailModal'
import type { EventResponse, ViewMode } from '../types/event'
import styles from './page.module.css'

export default function Page() {
  const [activeView, setActiveView] = useState<ViewMode>('calendar')

  useEffect(() => {
    setActiveView(window.matchMedia('(min-width: 768px)').matches ? 'calendar' : 'list')
  }, [])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createDate, setCreateDate] = useState<string | undefined>(undefined)
  const [viewingEvent, setViewingEvent] = useState<EventResponse | null>(null)
  const [editingEvent, setEditingEvent] = useState<EventResponse | null>(null)
  const {
    events, loading, error,
    currentMonth, activeFilter, activeCategoryFilter,
    setCurrentMonth, setActiveFilter, setActiveCategoryFilter, refresh,
  } = useEvents()

  function openDetail(event: EventResponse) {
    setViewingEvent(event)
  }

  function openEdit(event: EventResponse) {
    setViewingEvent(null)
    setEditingEvent(event)
  }

  return (
    <div className={styles.app}>
      <Header activeView={activeView} onViewChange={setActiveView} />
      <FilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <CategoryFilterTabs activeCategory={activeCategoryFilter} onCategoryChange={setActiveCategoryFilter} />
      <main className={styles.main}>
        <MonthNav
          currentMonth={currentMonth}
          onPrev={() => setCurrentMonth(getPrevMonth(currentMonth))}
          onNext={() => setCurrentMonth(getNextMonth(currentMonth))}
          onToday={() => setCurrentMonth(getCurrentMonth())}
          onCreateClick={() => { setCreateDate(undefined); setShowCreateModal(true); }}
        />
        {loading && <div className={styles.loading}>読み込み中...</div>}
        {error && <div className={styles.error}>{error}</div>}
        {!loading && !error && activeView === 'calendar' && (
          <CalendarView
            events={events}
            currentMonth={currentMonth}
            onEdit={openDetail}
            onDateClick={date => { setCreateDate(date); setShowCreateModal(true); }}
          />
        )}
        {!loading && !error && activeView === 'list' && (
          <ListView events={events} onEdit={openDetail} />
        )}
      </main>
      {showCreateModal && (
        <CreateModal
          onClose={() => setShowCreateModal(false)}
          onCreated={refresh}
          initialDate={createDate}
        />
      )}
      {viewingEvent && (
        <DetailModal
          event={viewingEvent}
          onClose={() => setViewingEvent(null)}
          onEdit={openEdit}
          onDeleted={refresh}
        />
      )}
      {editingEvent && (
        <EditModal
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onUpdated={refresh}
          onDeleted={refresh}
        />
      )}
    </div>
  )
}

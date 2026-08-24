import React, { useState } from 'react'
import Icon from '../icons/Icon.jsx'
import Modal from '../common/Modal.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { HANDOVER_QUEUE } from '../../data/mockData.js'

const STAGES = ['approved', 'held', 'scheduled', 'returned']
const STAGE_LABEL = {
  approved: { en: 'Claim Approved', km: 'ការទាមទារត្រូវបានអនុម័ត' },
  held: { en: 'Held at Office', km: 'កាន់កាប់នៅការិយាល័យ' },
  scheduled: { en: 'Handover Scheduled', km: 'បានកំណត់ពេលប្រគល់ជូនវិញ' },
  returned: { en: 'Returned', km: 'បានប្រគល់ជូនវិញ' },
}

export default function HandoverManagement() {
  const { tr, toast } = useApp()
  const [rows, setRows] = useState(HANDOVER_QUEUE)
  const [scheduleFor, setScheduleFor] = useState(null)
  const [dateTime, setDateTime] = useState('')

  function advance(idx) {
    setRows((list) => list.map((r, i) => {
      if (i !== idx) return r
      const currentIdx = STAGES.indexOf(r.stage)
      const nextStage = STAGES[Math.min(currentIdx + 1, STAGES.length - 1)]
      return { ...r, stage: nextStage }
    }))
  }

  function openSchedule(idx) {
    setScheduleFor(idx)
    setDateTime('')
  }

  function confirmSchedule() {
    if (!dateTime) {
      toast('error', tr('Pick a date and time first', 'សូមជ្រើសរើសកាលបរិច្ឆេទ និងម៉ោងជាមុន'))
      return
    }
    setRows((list) => list.map((r, i) => (i === scheduleFor ? { ...r, stage: 'scheduled', scheduledFor: dateTime } : r)))
    setScheduleFor(null)
    toast('success', tr('Handover scheduled', 'បានកំណត់ពេលប្រគល់ជូនវិញ'))
  }

  function confirmReturn(idx) {
    setRows((list) => list.map((r, i) => (i === idx ? { ...r, stage: 'returned' } : r)))
    toast('success', tr('Item marked as returned 🎉', 'វត្ថុត្រូវបានសម្គាល់ថាបានប្រគល់ជូនវិញ 🎉'))
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Handover Management', 'ការគ្រប់គ្រងការប្រគល់ជូន')}</h1>
          <div className="sub">{tr('Track claimed items from approval through physical handover', 'តាមដានវត្ថុដែលបានទាមទារពីការអនុម័តរហូតដល់ការប្រគល់ជូនផ្ទាល់')}</div>
        </div>
      </div>

      <div className="grid grid-3">
        {rows.map((r, idx) => {
          const stageIdx = STAGES.indexOf(r.stage)
          return (
            <div className="card card-pad" key={r.id}>
              <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 4 }}>{r.title}</div>
              <div className="item-meta" style={{ marginBottom: 14 }}>{tr('Claimant', 'អ្នកទាមទារ')}: {r.claimant}</div>

              <div className="timeline">
                {STAGES.map((s, i) => (
                  <div className={`tl-step ${i < stageIdx ? 'done' : i === stageIdx ? 'current' : ''}`} key={s}>
                    <div className="tl-dot">{i < stageIdx && <Icon name="check" size={11} strokeWidth={3} />}</div>
                    <div className="tl-txt">
                      <div className="t">{tr(STAGE_LABEL[s].en, STAGE_LABEL[s].km)}</div>
                      {s === 'scheduled' && r.scheduledFor && <div className="s">{r.scheduledFor}</div>}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 16 }}>
                {r.stage === 'approved' && (
                  <button className="btn btn-primary btn-block" onClick={() => advance(idx)}>{tr('Mark as Held', 'សម្គាល់ថាកាន់កាប់')}</button>
                )}
                {r.stage === 'held' && (
                  <button className="btn btn-primary btn-block" onClick={() => openSchedule(idx)}>{tr('Schedule Handover', 'កំណត់ពេលប្រគល់ជូន')}</button>
                )}
                {r.stage === 'scheduled' && (
                  <button className="btn btn-green-ghost btn-block" onClick={() => confirmReturn(idx)}>{tr('Confirm Returned', 'បញ្ជាក់ថាបានប្រគល់ជូនវិញ')}</button>
                )}
                {r.stage === 'returned' && (
                  <span className="badge badge-green" style={{ width: '100%', justifyContent: 'center', padding: '9px 0' }}>
                    ✓ {tr('Complete', 'បានបញ្ចប់')}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <Modal
        open={scheduleFor !== null}
        onClose={() => setScheduleFor(null)}
        title={tr('Schedule Handover', 'កំណត់ពេលប្រគល់ជូន')}
        footer={(
          <>
            <button className="btn btn-outline" onClick={() => setScheduleFor(null)}>{tr('Cancel', 'បោះបង់')}</button>
            <button className="btn btn-primary" onClick={confirmSchedule}>{tr('Confirm', 'បញ្ជាក់')}</button>
          </>
        )}
      >
        <div className="field-group">
          <label>{tr('Date & time', 'កាលបរិច្ឆេទ និងម៉ោង')}</label>
          <input type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} />
        </div>
        <div className="field-hint">{tr('The claimant will be notified once this is confirmed.', 'អ្នកទាមទារនឹងទទួលបានការជូនដំណឹងនៅពេលការនេះត្រូវបានបញ្ជាក់។')}</div>
      </Modal>
    </section>
  )
}

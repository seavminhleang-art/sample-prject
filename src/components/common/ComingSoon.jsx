import React from 'react'
import { useApp } from '../../context/AppContext.jsx'

export default function ComingSoon({ titleEn, titleKm }) {
  const { tr } = useApp()
  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr(titleEn, titleKm)}</h1>
          <div className="sub">{tr('This section is a placeholder — extend it to fit your data model.', 'ផ្នែកនេះជាកន្លែងទុកសម្រាប់អនាគត — សូមបន្ថែមទិន្នន័យផ្ទាល់ខ្លួន។')}</div>
        </div>
      </div>
      <div className="card empty">
        <b>{tr('Coming soon', 'ឆាប់ៗនេះ')}</b>
        <span>{tr('Wire this page up to your API once the backend is ready.', 'ភ្ជាប់ទំព័រនេះទៅ API របស់អ្នកនៅពេលខាងក្រោយត្រៀមរួច។')}</span>
      </div>
    </section>
  )
}

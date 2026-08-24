import React from 'react'
import {
  ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts'
import FakeMap from '../common/FakeMap.jsx'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { LINE_CHART_DATA, BAR_CHART_DATA, DONUT_DATA, HBAR_DATA } from '../../data/mockData.js'

export default function Admin() {
  const { tr, toast } = useApp()

  const kpis = [
    { label: tr('Total Posts', 'ប្រកាសសរុប'), value: 312, trend: '↑ 8%' },
    { label: tr('Returned Items', 'វត្ថុបានប្រគល់ជូនវិញ'), value: 198, trend: '↑ 5%' },
    { label: tr('Return Rate', 'អត្រាប្រគល់ជូនវិញ'), value: '63%', trend: '↑ 2%' },
    { label: tr('Avg. Days to Return', 'ថ្ងៃជាមធ្យមដើម្បីប្រគល់ជូនវិញ'), value: '3.4', trend: '↓ 0.6', down: true },
  ]

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Reports & Analytics', 'របាយការណ៍ និងវិភាគ')}</h1>
          <div className="sub">{tr('System-wide performance and location intelligence', 'ដំណើរការទាំងមូល និងទិន្នន័យទីតាំង')}</div>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => toast('success', 'CSV export started')}>
          <Icon name="download" size={16} />
          <span>{tr('Export CSV', 'នាំចេញ CSV')}</span>
        </button>
      </div>

      <div className="grid grid-4">
        {kpis.map((k) => (
          <div className="card stat-card hoverlift" key={k.label}>
            <span className="stat-label">{k.label}</span>
            <div className="stat-num">{k.value}</div>
            <div className={`stat-trend ${k.down ? 'down' : 'up'}`}>{k.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card card-pad">
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>{tr('Items Over Time', 'វត្ថុតាមពេលវេលា')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={LINE_CHART_DATA}>
              <CartesianGrid stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="reported" name="Reported" stroke="#2563EB" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="returned" name="Returned" stroke="#16A34A" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card card-pad">
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>{tr('Lost vs Found', 'បាត់ ធៀបនឹង រកឃើញ')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={BAR_CHART_DATA}>
              <CartesianGrid stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="lost" name="Lost" fill="#DC2626" radius={[6, 6, 0, 0]} />
              <Bar dataKey="found" name="Found" fill="#16A34A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: 16 }}>
        <div className="card card-pad">
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>{tr('Return Rate', 'អត្រាប្រគល់ជូនវិញ')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={DONUT_DATA} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={2}>
                {DONUT_DATA.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card card-pad" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>{tr('Most Lost Categories', 'ប្រភេទបាត់ច្រើនបំផុត')}</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={HBAR_DATA} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563EB" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="sect-row"><h3>{tr('Location Hotspots', 'ចំណុចក្តៅនៃទីតាំង')}</h3></div>
      <div className="card card-pad">
        <div className="chips" style={{ marginBottom: 10 }}>
          <button className="chip active">All</button>
          <button className="chip">Lost</button>
          <button className="chip">Found</button>
        </div>
        <FakeMap height="230px" />
      </div>
    </section>
  )
}

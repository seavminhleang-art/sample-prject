import React from 'react'
import { NavLink } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function BottomNav() {
  const { tr } = useApp()
  return (
    <div className="bottom-nav">
      <div className="bn-row">
        <NavLink to="/" end className={({ isActive }) => `bn-item${isActive ? ' active' : ''}`}>
          <Icon name="dashboard" size={20} />
          <span>{tr('Home', 'ទំព័រដើម')}</span>
        </NavLink>
        <NavLink to="/forum" className={({ isActive }) => `bn-item${isActive ? ' active' : ''}`}>
          <Icon name="forum" size={20} />
          <span>{tr('Forum', 'វេទិកា')}</span>
        </NavLink>
        <NavLink to="/report" className="bn-item bn-fab">
          <Icon name="reportLost" size={24} strokeWidth={2.4} />
        </NavLink>
        <NavLink to="/browse" className={({ isActive }) => `bn-item${isActive ? ' active' : ''}`}>
          <Icon name="search" size={20} />
          <span>{tr('Lost & Found', 'វត្ថុបាត់')}</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `bn-item${isActive ? ' active' : ''}`}>
          <Icon name="profile" size={20} />
          <span>{tr('Profile', 'ប្រវត្តិរូប')}</span>
        </NavLink>
      </div>
    </div>
  )
}

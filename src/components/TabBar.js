import React from 'react';
import { Home, Activity, Sprout, Bell, User } from 'lucide-react';

export function TopTabBar({ items, activeId, onSelect }) {
  return (
    <nav className="top-tabbar" aria-label="Tab Bar Navigasi">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            className={`top-tab ${isActive ? 'active' : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <Icon size={15} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

const bottomTabs = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'pembibitan', label: 'Pembibitan', icon: Sprout },
  { id: 'notifikasi', label: 'Notifikasi', icon: Bell, badge: 2 },
  { id: 'profil', label: 'Profil', icon: User },
];

export function BottomTabBar({ activeId, onSelect }) {
  return (
    <nav className="bottom-tabbar" aria-label="Tab Bar Bawah">
      {bottomTabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeId === tab.id;
        return (
          <button
            key={tab.id}
            className={`bottom-tab ${isActive ? 'active' : ''}`}
            onClick={() => onSelect(tab.id)}
          >
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <Icon size={18} />
              {tab.badge && (
                <span
                  style={{
                    position: 'absolute',
                    top: -5,
                    right: -7,
                    background: '#dc2626',
                    color: '#fff',
                    fontSize: 9.5,
                    fontWeight: 700,
                    minWidth: 15,
                    height: 15,
                    borderRadius: 999,
                    display: 'grid',
                    placeItems: 'center',
                    padding: '0 3px',
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

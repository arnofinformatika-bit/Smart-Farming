import React, { useState } from 'react';
import {
  Home,
  Activity,
  Sprout,
  LayoutGrid,
  X,
} from 'lucide-react';

const primaryTabs = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'pembibitan', label: 'Pembibitan', icon: Sprout },
];

export function BottomTabBar({ activeId, onSelect, moreItems = [] }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const isMoreActive = moreItems.some((item) => item.id === activeId);

  const handleSelectItem = (id) => {
    setMoreOpen(false);
    onSelect(id);
  };

  return (
    <>
      {moreOpen && (
        <div
          className="more-sheet-backdrop"
          onClick={() => setMoreOpen(false)}
          aria-hidden="true"
        />
      )}

      {moreOpen && (
        <div className="more-sheet" role="dialog" aria-label="Menu Lainnya">
          <div className="more-sheet-header">
            <span>Menu Lainnya</span>
            <button
              className="more-sheet-close"
              onClick={() => setMoreOpen(false)}
              aria-label="Tutup Menu Lainnya"
            >
              <X size={16} />
            </button>
          </div>
          <div className="more-sheet-grid">
            {moreItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  className={`more-sheet-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectItem(item.id)}
                >
                  <span className="more-sheet-icon">
                    <Icon size={19} />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <nav className="bottom-tabbar" aria-label="Tab Bar Bawah">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              className={`bottom-tab ${isActive ? 'active' : ''}`}
              onClick={() => handleSelectItem(tab.id)}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button
          className={`bottom-tab ${isMoreActive || moreOpen ? 'active' : ''}`}
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
        >
          <LayoutGrid size={18} />
          <span>Menu Lainnya</span>
        </button>
      </nav>
    </>
  );
}

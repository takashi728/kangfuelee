import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', icon: 'home', label: '首页' },
  { path: '/schedule', icon: 'calendar_today', label: '日程' },
  { path: '/programs', icon: 'clinical_notes', label: '康复项目' },
  { path: '/messages', icon: 'chat_bubble', label: '消息' },
  { path: '/profile', icon: 'person', label: '个人中心' },
];

export default function Layout() {
  const location = useLocation();

  return (
    <div className="bg-background text-on-surface antialiased font-body-md min-h-screen pb-24 md:pb-0 flex flex-col">
      {/* TopAppBar */}
      <header className="bg-white dark:bg-slate-900 shadow-sm dark:shadow-none border-b border-slate-100 dark:border-slate-800 docked full-width top-0 sticky z-40">
        <div className="flex justify-between items-center w-full px-4 h-16 max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            {location.pathname === '/profile' && (
               <button aria-label="Go back" className="text-primary hover:bg-surface-container-low transition-colors duration-200 p-sm rounded-full flex items-center justify-center h-12 w-12 md:hidden">
                 <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
               </button>
            )}
            <div className={`w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container ${location.pathname === '/profile' ? 'hidden md:flex' : 'flex'} items-center justify-center bg-primary-container`}>
              {/* Fallback image if no specific one is needed, or the user profile image */}
              <img
                alt="User Avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzAueatGiCOTu2-A3byM3eF3aQL5zIFRxJMQ-6yhTDq18jLLCsevAWDsIKMyIxVE9vXxSUalwxpB8L4qXokJy4jNa1IiunhmR9CLOa9MFK2FSvlALy3kbXF6J8l1TdCuiXrRZZEJxGmlTtHlML8HjYJuIqNsSp7Z-jNEWLMrUTGeDygTKRzec2Wd2C8D2xfMzAfQ5vOiNyULKytfk58r_FxWQPH6LhpSueWAuy-EeH1AjWp4EgdQlt8Qj5ojY_CnNAgcV1BdZFn3k"
              />
            </div>
            <h1 className="font-public-sans text-xl font-bold text-[#285B5F] dark:text-teal-500">
              {location.pathname === '/profile' ? '我的' : location.pathname === '/messages' ? '康复护理' : 'RehabCare'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 text-slate-500 transition-colors">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <Outlet />

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 right-0 flex justify-around items-center h-20 px-2 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 shadow-lg dark:shadow-none z-50 md:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center px-3 py-1 active:scale-95 transition-transform duration-150 ${
                isActive
                  ? 'bg-teal-50 dark:bg-teal-900/30 text-[#285B5F] dark:text-teal-100 rounded-xl'
                  : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`
            }
          >
             {({ isActive }) => (
                <>
                  <span
                    className="material-symbols-outlined"
                    data-icon={item.icon}
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {item.icon}
                  </span>
                  <span className="font-public-sans text-[11px] font-medium mt-1">
                    {item.label}
                  </span>
                </>
             )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

import React from 'react'
import { Sidebar } from './sidebar'
import Header from './header'

function BaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    <div className="flex bg-background-light dark:bg-background-dark min-h-screen text-slate-900 dark:text-white">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto custom-scrollbar">
        <Header />
        <div className="p-6">
            {children}
        </div>
        </main>
    </div>
    </>
  )
}

export default BaseLayout
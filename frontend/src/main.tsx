import React from 'react'
import ReactDOM from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App'
import './index.css'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {PUBLISHABLE_KEY ? (
      <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
        <App />
      </ClerkProvider>
    ) : (
      <div className="flex h-screen items-center justify-center bg-[#F7F8FC] px-6 text-center text-[#111827]">
        <div className="max-w-md space-y-3">
          <div className="text-4xl">☕</div>
          <h1 className="text-xl font-semibold">Authentication is not configured</h1>
          <p className="text-sm text-[#6B7280]">
            Set <code>VITE_CLERK_PUBLISHABLE_KEY</code> in the frontend environment and restart the app.
          </p>
        </div>
      </div>
    )}
  </React.StrictMode>,
)

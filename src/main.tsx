import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryProvider } from "@/providers/query-client.tsx"
import { RouterProvider } from "@/providers/router.tsx"

import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <RouterProvider/>
    </QueryProvider>
  </StrictMode>,
)

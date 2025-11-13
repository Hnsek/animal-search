import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { RouterProvider, QueryProvider} from "@/providers"

import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <RouterProvider/>
    </QueryProvider>
  </StrictMode>,
)

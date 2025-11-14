import { createFileRoute } from '@tanstack/react-router'
import home from '@/features/home'

export const Route = createFileRoute('/')({
  component: home,
})

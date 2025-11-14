import { createFileRoute } from '@tanstack/react-router'

import RouteComponent from "@/features/search"

type Query = {
  q: string
}

export const Route = createFileRoute('/search')({
  component: RouteComponent,
  validateSearch:(search : Record<string, unknown>) : Query => {
    return {
      q: search.q as string
    }
  },
  loaderDeps: ({ search }) => ({
    q: search.q,
  }),
})

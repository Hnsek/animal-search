import { createFileRoute } from '@tanstack/react-router'
import Header from "@/components/header"

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="p-2">
      <Header>
          <Header.Title>Agile Content Frontend test</Header.Title>
      </Header>
    </div>
  )
}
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
          <Header.Actions>
              <Header.User uri='https://horizontes.sbc.org.br/wp-content/uploads/2016/11/alan_turing.jpg'></Header.User>
          </Header.Actions>
      </Header>
    </div>
  )
}
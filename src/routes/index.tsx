import { createFileRoute } from '@tanstack/react-router'
import Header from "@/components/header"
import "./style.css"
import Input from '@/components/input'

import MagnifyingGlassIcon from "@/assets/icons/magnifying-glass.svg"
import XICon from "@/assets/icons/x.svg"

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className='page-container'>
      <Header>
          <Header.Title>Agile Content Frontend test</Header.Title>
          <Header.Actions>
              <Header.User uri='https://horizontes.sbc.org.br/wp-content/uploads/2016/11/alan_turing.jpg'></Header.User>
          </Header.Actions>
      </Header>
      <Content/>
    </div>
  )
}

const Content = () => {
  return <div className='content-container'>
      <Input.SearchInput>
        <Input.LeftIcon>
          <img src={MagnifyingGlassIcon}/>
        </Input.LeftIcon>
        <Input/>
        <Input.RightIcon>
          <button className='x-button'>
            <img src={XICon}/>
          </button>
        </Input.RightIcon>
      </Input.SearchInput>
  </div>
}
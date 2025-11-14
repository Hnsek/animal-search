import { createFileRoute, useNavigate } from '@tanstack/react-router'
import Header from "@/components/header"
import "./style.css"
import Input from '@/components/input'
import Button from '@/components/button'
import MagnifyingGlassIcon from "@/assets/icons/magnifying-glass.svg"
import XICon from "@/assets/icons/x.svg"
import { useState } from 'react'
import Footer from '@/components/footer'
import packageJSON from ":/package.json"

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className='page-container'>
      <Header>
          <Header.Title>Animal Search</Header.Title>
          <Header.Actions>
              <Header.User uri='https://horizontes.sbc.org.br/wp-content/uploads/2016/11/alan_turing.jpg'></Header.User>
          </Header.Actions>
      </Header>
      <Content/>
      <Footer>
        <Footer.Title>© Animal Search</Footer.Title>
        <Footer.DescriptionContainer>
            <Footer.Description>version {packageJSON.version}</Footer.Description>
        </Footer.DescriptionContainer>
      </Footer>
    </div>
  )
}

const Content = () => {

  const navigate = useNavigate()

  const [value, setValue] = useState<string>("")

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
  }

  const onClear = () => setValue("")

  const onSearch = () => {
    if(!value){
      return
    }

    navigate({
      to:"/search",
      search:{
        q: value
      }
    })
  }

  return <div className='content-container'>
      <div className='content-form-container'>
        <Input.SearchInput className='search-input'>
          <Input.LeftIcon>
            <img src={MagnifyingGlassIcon}/>
          </Input.LeftIcon>
          <Input value={value} onChange={onChange}/>
          {
            value ?
              <Input.RightIcon>
                <button className='x-button' onClick={onClear}>
                  <img src={XICon}/>
                </button>
              </Input.RightIcon>
              :
              undefined
          }
        </Input.SearchInput>
        { value ? <Button onClick={onSearch} className='button-inactive'>Buscar</Button> : undefined }
      </div>
  </div>
}
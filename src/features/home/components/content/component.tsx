import { useNavigate } from '@tanstack/react-router'
import "./style.css"
import Input from '@/components/input'
import Button from '@/components/button'
import MagnifyingGlassIcon from "@/assets/icons/magnifying-glass.svg"
import XICon from "@/assets/icons/x.svg"
import { useState } from 'react'
export const Content = () => {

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
import Header from '@/components/header'
import Input from '@/components/input'

import MagnifyingGlassIcon from "@/assets/icons/magnifying-glass.svg"
import XICon from "@/assets/icons/x.svg"
import { useState } from 'react'

type SearchHeaderProps = {
  query : string
}

export const SearchHeader = (props : SearchHeaderProps) => {

    const [value, setValue] = useState<string>(props.query || "")
    
    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
    }

    const onClear = () => setValue("")

    return <Header>
        <Header.TitleContainer>
          <Header.Title>Animal Search</Header.Title>
          <Input.SearchInput style={{height: "2em"}}>
              <Input.LeftIcon>
                <img src={MagnifyingGlassIcon}/>
              </Input.LeftIcon>
              <Input value={value} onChange={onChange} style={{width:"20em"}}/>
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
        </Header.TitleContainer>
        <Header.Actions>
            <Header.User uri='https://horizontes.sbc.org.br/wp-content/uploads/2016/11/alan_turing.jpg'></Header.User>
        </Header.Actions>
    </Header>
}
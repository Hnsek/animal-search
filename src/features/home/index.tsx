import Header from "@/components/header"
import "./style.css"
import Footer from '@/components/footer'
import packageJSON from ":/package.json"
import Content from './components/content'

export default () => {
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
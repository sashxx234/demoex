import { Card, Form, Button } from "react-bootstrap"
import image from '../assets/media/1679169355_design-pibig-info-p-sovr.jpg'
import { useNavigate } from "react-router"
function Main(){
    const user = JSON.parse(localStorage.getItem('user')) 
     const nav = useNavigate()
    return(
        <Card >
  <Card.Body>
    <Card.Title>КонференцииРФ</Card.Title>
    <Card.Text>
   Портал «Конференции.РФ» представляет собой информационную
систему для бронирования помещений для проведения Всероссийских
конференций.
    </Card.Text>
    <img src={image} width={300} alt="" />
    <br />
    {user ?(
        <Button style={{backgroundColor: '#007bff'}} onClick={()=>{nav('/profile')}}>Профиль</Button>

    ):(
        <Button style={{backgroundColor: '#007bff'}} onClick={()=>{nav('/auth')}}>Войти</Button>
    )}
  </Card.Body>
</Card>
    )
}

export default Main


import { useState } from "react"
import { useNavigate } from "react-router"
import { Card, Form, Button } from "react-bootstrap"

 function Auth() {
    const [login, setLogin] = useState('')
    const [pass, setPass] = useState('')
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if(login === 'Conf2027' && pass === 'Demo77'){
            localStorage.setItem('admin', JSON.stringify('admin'))
            nav('/adm')
        }

        try {
            const response = await fetch('http://localhost:3000/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({login, pass})
            })
            const data = await response.json()

            if (data.success) {
                localStorage.setItem('user', JSON.stringify(data.data[0]))
                nav('/profile')
            } else {
                alert('Неверный логин или пароль')
                
            }
            console.log(data)
        } catch(error) {
            
             console.log(error)
        }
    }

    return (
        <Card style={{ maxWidth: 420, margin: '40px auto' }}>
            <Card.Body >
                <Card.Title >Вход</Card.Title>
                <Form onSubmit={handleSubmit}> 
                    <Form.Group >
                        <Form.Control placeholder="Логин"  data-testid="login-login"  value={login}  onChange={e => setLogin(e.target.value)} required   />
                    </Form.Group>

                    <Form.Group>
                        <Form.Control type="password" data-testid="login-password" placeholder="Пароль"    value={pass} onChange={e => setPass(e.target.value)}required />
                    </Form.Group>

                    <Button style={{backgroundColor: '#007bff'}} type="submit" data-testid="login-submit">Войти</Button>
                    <div className="text-center">
                        <a href="/reg">Регистрация</a>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    )
}
export default Auth

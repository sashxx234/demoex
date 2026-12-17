import { useState } from "react"
import { useNavigate } from "react-router"
import { Card, Form, Button } from "react-bootstrap"

 function Reg() {
    const [login, setLogin] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [fio, setFio] = useState('')
    const [pass, setPass] = useState('')
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch('http://localhost:3000/reg', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ login, pass, fio, phone, email }),
            })
            const data = await response.json()

            if (data.success) {
                nav('/auth')
            } else {
                alert('Такой логин уже существует')
            }
        } catch(error) {
            alert('Сервер недоступен')
        }
    }

    return (
        <Card style={{ maxWidth: 420, margin: '40px auto' }}>
            <Card.Body >
                <Card.Title >Регистрация</Card.Title>
                <Form onSubmit={handleSubmit}>
                    <Form.Group >
                        <Form.Control placeholder="Логин"  data-testid="reg-login"  value={login}  onChange={e => setLogin(e.target.value)} required  minLength={6}   pattern="[A-Za-z0-9]+"  title="Логин: только латиница и цифры, минимум 6 символов" />
                    </Form.Group>

                    <Form.Group>
                        <Form.Control data-testid="reg-phone" placeholder="8(999)123-45-67" value={phone} onChange={e => setPhone(e.target.value)} required  pattern="8\([0-9]{3}\)[0-9]{3}-[0-9]{2}-[0-9]{2}" title="Формат: 8(XXX)XXX-XX-XX" />
                    </Form.Group>

                    <Form.Group>
                        <Form.Control type="email"  data-testid="reg-email"   placeholder="Почта"   value={email}   onChange={e => setEmail(e.target.value)}   required  title="Введите корректный email" />
                    </Form.Group>

                    <Form.Group>
                        <Form.Control  data-testid="reg-fullname" placeholder="ФИО"  value={fio}  onChange={e => setFio(e.target.value)}   required pattern="[А-Яа-яЁё\s]+"title=" только кириллица и пробелы" />
                    </Form.Group>

                    <Form.Group>
                        <Form.Control type="password" data-testid="reg-password" placeholder="Пароль"    value={pass} onChange={e => setPass(e.target.value)}required minLength={8}title="Пароль: минимум 8 символов" />
                    </Form.Group>

                    <Button  type="submit" data-testid="reg-submit">Создать пользователя</Button>
                    <div className="text-center">
                        <a href="/auth">Уже зарегистрированы? Войти</a>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    )
}
export default Reg
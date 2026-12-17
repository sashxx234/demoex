import { useState } from "react"
import { useNavigate } from "react-router"
import { Card, Form, Button } from "react-bootstrap"
function FormReq() {
    const [roomId, setRoomId] = useState('')
    const [startDate, setStartData] = useState('')
    const [paymentId, setPaymentId] = useState('') 
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const user = JSON.parse(localStorage.getItem('user'))

        try {
            const response = await fetch('http://localhost:3000/form-req', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    room_id: roomId,
                    start_date: startDate,
                    payment_id: paymentId,
                    user_id: user.id
                })
            })
            const data = await response.json()

            if (data.success) {
                alert('Заявка успешно создана')
            } else {
                alert('Не удалось создать заявку')
            }
        } catch(error) {
            console.log(error)
        }
    }

    return (
 <Card style={{ maxWidth: 460, margin: '40px auto' }}>
    <Card.Body>
    <Card.Title className="mb-3">Новая заявка</Card.Title>
    <Form onSubmit={handleSubmit}>
            <Form.Select value={roomId} onChange={e => setRoomId(e.target.value)} required title="Выберите помещение">
            <option value="1">Аудитория</option>
            <option value="2">Коворкинг</option>
            <option value="3">Кинозал</option>
             </Form.Select>
         <Form.Control type="date" value={startDate} onChange={e => setStartData(e.target.value)} required/>
                   

                 <Form.Select value={paymentId} onChange={e => setPaymentId(e.target.value)} required >
            <option value='1'>при очном посещении</option>
            <option value='2'>переводом по СБП</option>
          
             </Form.Select>

                    <Button type="submit" className="w-100 mb-2">Отправить</Button>
                    <Button variant="outline-secondary" className="w-100" onClick={() => nav('/profile')}>Назад</Button>
                </Form>
            </Card.Body>
        </Card>
    )
}


export default FormReq
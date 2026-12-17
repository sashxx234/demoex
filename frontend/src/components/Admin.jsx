import { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { Card, Table, Form, Button } from "react-bootstrap"

const statuses = [
    { id: 1, name: 'Новая' },
    { id: 2, name: 'Мероприятие назначено' },
    { id: 3, name: 'Завершено' }
]
 function Admin() {
    const [requests, setRequests] = useState([]) 
   
    const nav = useNavigate()

    const loadRequests = async () => {
        try {
            const response = await fetch('http://localhost:3000/all-req')
            const data = await response.json()
            setRequests(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        loadRequests()
    }, [])

    const changeStatus = async (requestId, statusName) => {
        const status = statuses.find(s => s.name === statusName)
        if (!status) return

        try {
            await fetch('http://localhost:3000/status', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ request_id: requestId, status_id: status.id }),
            })
            loadRequests()
        } catch (error) {
            console.log(error)
        }
    }

    const logout = () => {
        localStorage.removeItem('admin')
        nav('/auth')
    }

  

    return (
        <Card style={{ maxWidth: 900, margin: '40px auto' }}>
            <Card.Body>
                <Card.Title className="mb-3">Панель администратора</Card.Title>

                    <Table striped bordered hover>
                        <thead>
                            <tr>
                            <th>Пользователь</th>
                                <th>Помещение</th>
                                <th>Дата</th>
                                <th>Оплата</th>
                                <th>Статус</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map(r => (
                                <tr key={r.id}>
                                    <td>{r.fio}</td>
                                    <td>{r.room}</td>
                                    <td>{new Date(r.start_date).toLocaleDateString()}</td>
                                    <td>{r.type}</td>
                                    <td>{r.status}</td>
                                    <td>
                                        <Form.Select size="sm" value={r.status} onChange={e => changeStatus(r.id, e.target.value)}>
                                        {statuses.map(s => (<option key={s.id}>{s.name}</option>))}
                                        </Form.Select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
              

                <Button  onClick={logout}>Выйти</Button>
            </Card.Body>
        </Card>
    )
}

export default Admin
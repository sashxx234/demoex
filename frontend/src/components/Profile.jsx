import { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { Card, Button, Table } from "react-bootstrap"

function Profile() {
    const [requests, setRequests] = useState([])
    const nav = useNavigate()

    const user = JSON.parse(localStorage.getItem('user'))

    const fetchRequests = async (userId) => {
        try {
            const response = await fetch(`http://localhost:3000/req/${userId}`)
            const data = await response.json()
            setRequests(data)
        } catch (error) {
            console.log(error)
        }
        
    }
    

    useEffect(() => {
        if (user) {
            fetchRequests(user.id)
        }
    }, [])

    const logout = () => {
        localStorage.removeItem('user')
        nav('/auth')
    }

    return (
        <Card style={{ maxWidth: 800, margin: '40px auto' }}> 
            <Card.Body>
                <Card.Title className="mb-3">Профиль</Card.Title>

                <Button  onClick={() => nav('/form-req')}>Создать заявку</Button>
                
                <Button  onClick={logout}>Выйти</Button>

                <h5>Мои заявки</h5>
          
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>Помещение</th>
                                <th>Дата</th>
                                <th>Оплата</th>
                                <th>Статус</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map(r => (
                                <tr key={r.id}>
                                    <td>{r.room}</td>
                                    <td>{new Date(r.start_date).toLocaleDateString()}</td>
                                    <td>{r.type}</td>
                                    <td>{r.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                
            </Card.Body>
        </Card>
    )
}
export default Profile
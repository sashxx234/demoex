import cors from 'cors'
import mysql from 'mysql2/promise'
import express from 'express'

const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'conf_schema' 
}) 

try {
    await connection.connect()
} catch (error) {
    console.log(error)
}
const app = express()
app.use(cors(),express.json())

app.post('/reg', async(req,res)=>{
    try {
        const {login, pass, fio, phone, email} = req.body
        await connection.query(
            'INSERT INTO users(login, pass, fio, phone, email) VALUES (?,?,?,?,?)',
            [login, pass, fio, phone, email]
        )
        res.json({success: true})
    } catch (error) {
       res.json({success: false}) 
    }
})

app.post("/auth", async (req, res) => {
    try {
        const { login, pass } = req.body;
        const [results] = await connection.query(
            "SELECT * FROM users WHERE login = ? AND pass = ?",
            [login, pass]
        )

        if (results.length > 0) {
            res.json({ success: true, data: results })
        } else {
            res.json({ success: false, data: [] })
        }
    } catch (error) {
        res.json({ success: false, data: [] })
    }
})




app.get('/req/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const [results] = await connection.query(
            'SELECT rs.*, rm.room, p.type, s.status FROM requests rs JOIN rooms rm ON rm.id = rs.room_id JOIN payment_type p ON p.id = rs.payment_id JOIN statuses s ON s.id = rs.status_id WHERE rs.user_id = ?',
            [userId]
        )
        res.json(results)
        console.log(results)
    } catch (error) {
        console.log(error)
        res.json([])
    }
})

app.get('/all-req', async(req,res)=>{
    try {
        const [results] = await connection.query(
            'SELECT rs.*,u.fio, rm.room, p.type, s.status FROM requests rs JOIN rooms rm ON rm.id = rs.room_id JOIN payment_type p ON p.id = rs.payment_id JOIN statuses s ON s.id = rs.status_id JOIN users u ON u.id = rs.user_id'
        )
        res.json(results)
    } catch (error) {
        console.log(error)
        res.json([])
    }
})

app.put('/status', async (req, res) => {
    try {
        const { request_id, status_id } = req.body;
        await connection.query(
            "UPDATE requests SET status_id = ? WHERE id = ?",
            [status_id, request_id]
        )
        res.json({ success: true })
    } catch (error) {
        console.log(error);
        res.json({ success: false })
    }
})

app.post('/form-req', async (req, res) => {
    try {
        const { room_id, start_date, payment_id, user_id } = req.body;
        await connection.query(
            "INSERT INTO requests (room_id, start_date, payment_id, status_id, user_id) VALUES (?, ?, ?, 1, ?)",
            [room_id, start_date, payment_id, user_id]
        )
        res.json({ success: true })
    } catch (error) {
        console.log(error)
        res.json({ success: false })
    }
})

app.listen(3000, ()=>{console.log('listen on 3000')})
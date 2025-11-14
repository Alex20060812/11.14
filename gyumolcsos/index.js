import express from 'express';
import fruits from './db.js';

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use(express.json());
app.get('/fruits', async (req, res) => {
    try {
        const [rows] = await fruits.query('SELECT * FROM fruits');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
app.get('/fruits/:id', async (req, res) => {
    const fruitId = req.params.id;
    try {
        const [rows] = await fruits.execute('SELECT * FROM fruits WHERE id = ?', [fruitId]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Fruit not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Database query failed' });
    }
});
app.post('/fruits', async (req, res) => {
    const { name, color, price } = req.body;
    try {
        const [result] = await fruits.execute(
            'INSERT INTO fruits (name, color, price) VALUES (?, ?, ?)',
            [name, color, price]
        );
        res.status(201).json({ id: result.insertId, name, color, price });
    } catch (error) {
        res.status(500).json({ error: 'Database insert failed' });
    }
});
app.put('/fruits/:id', async (req, res) => {
    const { id } = req.params;
    const { name, color, price } = req.body;
    try {
        const [result] = await fruits.execute(
            'UPDATE fruits SET name = ?, color = ?, price = ? WHERE id = ?',
            [name, color, price,id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Fruit not found' });
        }
        res.json({ id,name, color, price });
    } catch (error) {
        res.status(500).json({ error: 'Database update failed' });
    }
});
app.delete('/fruits/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await fruits.execute(
            'DELETE FROM fruits WHERE id = ?',
            [id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Fruit not found' });
        }
        res.json({ message: 'Fruit deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database delete failed' });
    }
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
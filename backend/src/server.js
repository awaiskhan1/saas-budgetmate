import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';

const app = express();
const port = process.env.PORT || 3000;
const secretKey = process.env.SECRET_KEY || 'your_secret_key';

app.use(cors());
app.use(bodyParser.json());

let items = [
    { id: 1, name: 'Groceries', category: 'expenses', amount: 150 },
    { id: 2, name: 'Rent', category: 'expenses', amount: 1200 },
    // Add more sample data here
];

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Server is up and running' });
});

app.get('/api/items', (req, res) => {
    try {
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const item = items.find(item => item.id === id);
        if (!item) return res.status(404).json({ error: 'Item not found' });
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/items', async (req, res) => {
    const { name, category, amount } = req.body;
    try {
        if (!name || !category || isNaN(amount)) return res.status(400).json({ error: 'Invalid input' });
        const newItem = { id: items.length + 1, name, category, amount };
        items.push(newItem);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/items/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { name, category, amount } = req.body;
    try {
        if (!name || !category || isNaN(amount)) return res.status(400).json({ error: 'Invalid input' });
        const itemIndex = items.findIndex(item => item.id === id);
        if (itemIndex === -1) return res.status(404).json({ error: 'Item not found' });
        items[itemIndex] = { ...items[itemIndex], name, category, amount };
        res.status(200).json(items[itemIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.delete('/api/items/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const itemIndex = items.findIndex(item => item.id === id);
        if (itemIndex === -1) return res.status(404).json({ error: 'Item not found' });
        items.splice(itemIndex, 1);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/stats', async (req, res) => {
    try {
        const totalExpenses = items.filter(item => item.category === 'expenses').reduce((acc, item) => acc + item.amount, 0);
        const totalIncome = items.filter(item => item.category === 'income').reduce((acc, item) => acc + item.amount, 0);
        res.status(200).json({ totalExpenses, totalIncome });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/search', async (req, res) => {
    const { query } = req.body;
    try {
        if (!query) return res.status(400).json({ error: 'Invalid input' });
        const results = items.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
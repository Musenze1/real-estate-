javascript
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Mock database route or business logic connector
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: 'online', 
        service: 'Musenze Real Estate Management API',
        owner: 'Friday Musefiu Ogunleye'
    });
});

// Property Analytics or Special Server-side handler
app.post('/api/inquiries', (req, res) => {
    const { propertyId, clientName, message } = req.body;
    
    if (!propertyId || !clientName) {
        return res.status(400).json({ error: 'Missing required inquiry fields.' });
    }

    // Process inquiry logic (e.g., save to DB or send email alert)
    console.log(`New Inquiry for Property ${propertyId} from ${clientName}: ${message}`);
    
    res.status(201).json({ success: true, message: 'Inquiry submitted successfully.' });
});

app.listen(PORT, () => {
    console.log(`Server is running smoothly on port ${PORT}`);
});
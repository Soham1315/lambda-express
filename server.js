// server.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.post('/stringLengths', (req, res) => {
    const strings = req.body.strings;
    if (!strings || !Array.isArray(strings)) {
        return res.status(400).json({ error: "Missing 'strings' array" });
    }
    const lengths = strings.map(s => s.length);
    res.json({ lengths });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

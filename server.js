const express = require('express');
const app = express();
const path = require('path');

// Express schaut jetzt einfach im Ordner 'public' und 'assets' nach
app.use(express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/api/images', (req, res) => {
    const dir = path.join(__dirname, 'assets/pics');
    require('fs').readdir(dir, (err, files) => {
        const images = files.filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f));
        res.json(images);
    });
});

app.listen(3005, '127.0.0.1');

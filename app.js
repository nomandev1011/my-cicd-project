const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send(`
        <html>
            <body style="background:#1a1a2e; color:white; 
                font-family:Arial; text-align:center; 
                padding:50px">
                <h1>🚀 Hello from Noman!</h1>
                <p>Deployed with Docker + GitHub Actions + AWS</p>
                <p>CI/CD Pipeline Working! ✅</p>
            </body>
        </html>
    `)
})

app.listen(3000, () => {
    console.log('App running on port 3000')
})
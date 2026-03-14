const http = require('http')
const fs = require('fs')
const path = require('path')
const PORT = process.env.PORT || 3000

const server = http.createServer((req, res) => {
    const { method, url } = req

    if (url === '/home') {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.write(fs.readFileSync(path.join(__dirname, 'public', 'home.html')))
        res.end()
    } else if (url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.write(fs.readFileSync(path.join(__dirname, 'public', 'about.html')))
        res.end()
    } else if (url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.write(fs.readFileSync(path.join(__dirname, 'public', 'contact.html')))
        res.end()
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' })
        res.write(fs.readFileSync(path.join(__dirname, 'public', '404.html')))
        res.end()
    }
})

server.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})
const http = require('http');

const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('welcome to home page!!')
    }
    // res.write('Hello im kaushik')
    // res.end()

    if(req.url==='/about'){
        res.end('about us')
    }
    res.end(`<a href = "/">back home</a> `)
})

server.listen(8080)
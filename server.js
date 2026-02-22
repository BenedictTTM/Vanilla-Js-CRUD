const http = require('http');

const server = http.createServer((req,res)=>{
    if(req.method === 'GET' && req.url==='/'){
        res.writeHead(200, {'Content-Type':'application/json'})
        res.end(JSON.stringify({
          status:'healthy',
          uptime:process.uptime(),
          timestamp: new Date().toDateString()
        }
        ))
        return;
      }

    if(
    console.log('request made');

})


server.listen(3000,()=> console.log('server is listening on port 3000'));
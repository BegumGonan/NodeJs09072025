import http from 'http';
import express from 'express';
import cors from 'cors';
import{Server} from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const port = 3000;
var list = [];
var localDB = [];

app.use(cors());

app.use(express.urlencoded({extended: true}));
app.use(express.json()) // To parse the incoming requests with JSON payloads

app.use('/static', express.static('public'))

io.on('connection', function (socket){
    console.log("Un socket connecté");
    console.log(socket.id);
    console.log(socket.handshake.remoteAddress);

    socket.on("newMessage", function(data){
        console.log(data);
        localDB.push(data);
        io.emit('updated', localDB)
    })
})

app.route('/addmessage')
.post(function (req,res) {
    console.log(req.socket.remoteAddress);
    console.log(req.body);
    if (req.body.user && req.body.msg) {
        localDB.push(req.body);  
    }  
})
.get(function (req, res) {
    res.json(  JSON.stringify(localDB)  )
})

app.get('/', function (req, res) {
    res.send('<h1>hello world steph</h1>')
})

app.get('/test/', function (req, res) {
    res.send('<h1>test steph</h1>')
})

server.listen(port, function () {
    console.log("server is listening");
    
})

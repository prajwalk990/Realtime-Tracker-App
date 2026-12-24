const express = require('express');

const app = express();

const http = require('http') ;
const path = require('path');
const socketio = require('socket.io');

const server = http.createServer(app);
const io = socketio(server);
const activeUsers = new Map();


server.listen(3000,function(req,err){
  console.log("server started at http::localhost:3000")
})

app.get('/', function (req, res){
  res.render("index");
});

app.set('view engine','ejs');
app.set('views', path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname,"public")));

io.on("connection",function (socket){
  console.log("connected");
  const markerColors = ["#e63946","#2a9d8f","#457b9d","#f4a261","#8e44ad","#16a085","#e67e22","#1d3557"];
  const nextColorIndex = io.nextColorIndex || 0;
  socket.color = markerColors[nextColorIndex % markerColors.length];
  io.nextColorIndex = nextColorIndex + 1;
  io.emit("user-count", io.engine.clientsCount);

  socket.on("request-active-users", function () {
    for (const [id, location] of activeUsers) {
      socket.emit("receive-location", { id, ...location });
    }
  });

  socket.on("send-location", function(data){
    const location = { ...data, color: socket.color };
    activeUsers.set(socket.id, location);
    io.emit("receive-location",{id:socket.id,...location});
  });

  socket.on("disconnect", function () {
    activeUsers.delete(socket.id);
    io.emit("user-disconnected", socket.id);
    io.emit("user-count", io.engine.clientsCount);
  });
});


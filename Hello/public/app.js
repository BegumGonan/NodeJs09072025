var button = document.querySelector(".send");
var input = document.querySelector('.msg');
var myName = "Befü";
var serverUrl = "http://192.168.50.17:3000/addmessage/"

var socket = io();

myName = prompt("Set your name")

button.addEventListener('click', function (evt) {
    var theMessage = input.value;
    input.value = "";
    // sendMessage(theMessage);
    socket.emit("newMessage", {user: myName, msg: theMessage})
})

socket.on('updated', function(data){
    console.log(data);
    var chatArea = document.querySelector(".chat")
    chatArea.innerHTML = ""

    for (let i = 0; i < data.length; i++) {
        console.log(data);
        console.log(data[i]);
            
        chatArea.innerHTML += '<div>' + data[i].user + ': ' + data[i].msg + '</div>';   
    }
})

// checkServer();

function sendMessage(msg) { // send to the server
    console.log("Send Data to server " + msg);
    var messageForServer = { user: myName, msg: msg };
    sendData(serverUrl, messageForServer)
}

function checkServer() {
    console.log('checking server');
    
    getData(serverUrl);
    setTimeout(function(){
        checkServer()
    },5000)
    
}


function addMessageToChat(msg) {
    console.log(msg);
}

function addUser(user) {
    console.log(user);
}

function connectToServer(params) {
    console.log("Je me connecte");
}

async function sendData(url, msg) {
    // const url = url;
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(msg),
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();
        console.log(json);
    } catch (error) {
        console.error(error.message);
    }
}

async function getData(url) {
    // const url = url;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();
        console.log(json);
        var messages = JSON.parse(json)
        var chatArea = document.querySelector(".chat")
        chatArea.innerHTML =""
        for (let i = 0; i < messages.length; i++) {
            console.log(messages);
            console.log(messages[i]);
            
            chatArea.innerHTML += '<div>' + messages[i].user+': '+messages[i].msg+'</div>';
            
        }
    } catch (error) {
        console.error(error.message);
    }
}
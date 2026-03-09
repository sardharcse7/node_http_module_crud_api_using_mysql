const http = require("http");
const mysql = require("mysql2");
const url = require("url");

// MySQl Connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'node_crud'
});

db.connect((err) => {
    if(err) throw err;
    console.log("Mysql Connected");
});

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    console.log(parsedUrl.pathname);
    console.log(req.method);
    console.log(parsedUrl.pathname.startsWith);

    if(parsedUrl.pathname === "/users" && req.method === "GET"){
        db.query("SELECT * FROM users", (err, result) => {
            if(err) throw err;
            res.writeHead(200, { "Content-Type": "application/json"});
            res.end(JSON.stringify(result));
        })
    }
    else if(parsedUrl.pathname === "/users" && req.method === "POST"){
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const userdata = JSON.parse(body);
            const sql = "INSERT INTO users (name, email) VALUES (?,?)";
            db.query(sql, [userdata.name, userdata.email], (err, result) => {
                res.writeHead(201, {"Content-Type": "application/json"});
                res.end(JSON.stringify({message: "user created successfully", user: userdata}));
            });
        })
    }
    else if(parsedUrl.pathname.startsWith("/users/") && req.method === "PUT"){
        const id = parsedUrl.pathname.split("/")[2];
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const userdata = JSON.parse(body);
            const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
            db.query(sql, [userdata.name, userdata.email, id], (err, result) => {
                res.writeHead(200, {"Content-Type": "application/json"});
                res.end(JSON.stringify({message: "User Updated Successfullt", user: userdata}));
            });
        });

    }
    else if(parsedUrl.pathname.startsWith("/users") && req.method === "DELETE"){
        const id = parsedUrl.pathname.split("/")[2];
        db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
            res.writeHead(200, {"Content-Type": "application/json"});
            res.end(JSON.stringify({message: "User Deleted Successfully"}));
        })
    }
    else{
        res.writeHead(404, {"Content-Type": "application/json"});
        res.end(JSON.stringify({message: "Route Not Found"}));
    }
});

server.listen(3000, () => {
    console.log("Server is running on 3000");
});


  


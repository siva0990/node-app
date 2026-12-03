const http = require("http");

function getMessage() {
    return "Hello from Node.js Application!";
}

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(getMessage());
});

if (require.main === module) {
    server.listen(80, "0.0.0.0", () => {
        console.log("Node.js application running on port 80");
    });
}

module.exports = { getMessage };

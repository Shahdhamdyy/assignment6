const mysql = require('mysql2');

const connection = mysql.createConnection(
    {
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'retail_store',
        port: 8889
    }
)
connection.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
    }
    else {
        console.log("Database connected successfully");
    }
})
module.exports = connection;

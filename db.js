const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "student",
  database: "cyber_simulation",
});

module.exports = pool.promise();
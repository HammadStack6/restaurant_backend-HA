// const mysql = require("mysql2");

// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root",
//   database: "restaurant_app",
// });

// connection.connect((err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("MySQL Connected");
//   }
// });

// module.exports = connection;
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "restaurant_app",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool.promise();

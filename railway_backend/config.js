require('dotenv').config();
const mysql = require('mysql2');

const url_db = process.env.DATABASE_URL;


const db = mysql.createConnection({url_db});



module.exports = db
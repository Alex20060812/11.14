import 'dotenv/config';
import mysql from 'mysql2/promise';


const pool = mysql.createPool({
    host: process.env.HOST || 'localhost',
    port: process.env.PORT || 3306,
    user: process.env.USER || 'root',
    password: process.env.PASSWORD || '',
    database: process.env.DATABASE || 'fruits_db',
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'eti-db',
    password: '032005',
    port: 5432,
});
module.exports = pool;



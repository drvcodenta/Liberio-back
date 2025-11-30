import { pool } from './pool.js';

async function migrate() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS posts (
        id INT AUTO_INCREMENT PRIMARY_KEY,
        title VARCHAR(255) NOT_NULL,
        content TEXT NOT_NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);

    console.log("Migration Complete.");
    process.exit(0);
}

migrate();
const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'test_db',
    password: 'postgres',
    port: 5432,
});

pool.on('connect', () => {
    console.log('Connected to PostgreSQL database');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

const getCallStack = () => {
    const stack = new Error().stack;
    const stackLines = stack.split('\n');
    
    const relevantStack = stackLines
        .slice(3)
        .filter(line => {
            return !line.includes('node_modules') && 
                   !line.includes('internal/') &&
                   !line.includes('node:');
        })
        .map(line => {
            const match = line.match(/at\s+(.+?)\s+\((.+?):(\d+):(\d+)\)/);
            if (match) {
                return `${match[1]} (${match[2]}:${match[3]})`;
            }
            const simpleMatch = line.match(/at\s+(.+?):(\d+):(\d+)/);
            if (simpleMatch) {
                return `${simpleMatch[1]}:${simpleMatch[2]}`;
            }
            return line.trim();
        });
    
    return relevantStack.join(' -> ');
};

const { logDatabaseError } = require('./logger');

const poolQueryWithTrace = async (query, values) => {
    const callStack = getCallStack();
    
    try {
        const result = await pool.query(query, values);
        return result;
    } catch (error) {
        logDatabaseError(query, values, callStack, error);
        throw error;
    }
};

module.exports = { pool, poolQueryWithTrace };

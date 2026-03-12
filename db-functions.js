const { poolQueryWithTrace } = require('./db-config');

const selectAll = async (input) => {
    try {
        const query = 'SELECT * FROM your_table WHERE column = $1';
        const values = [input];
        const result = await poolQueryWithTrace(query, values);
        return result.rows;
    } catch (error) {
        return false;
    }
};

const insertData = async (data) => {
    try {
        const query = 'INSERT INTO your_table (column1, column2) VALUES ($1, $2) RETURNING *';
        const values = [data.column1, data.column2];
        const result = await poolQueryWithTrace(query, values);
        return result.rows[0];
    } catch (error) {
        return false;
    }
};

const updateData = async (id, data) => {
    try {
        const query = 'UPDATE your_table SET column1 = $1, column2 = $2 WHERE id = $3 RETURNING *';
        const values = [data.column1, data.column2, id];
        const result = await poolQueryWithTrace(query, values);
        return result.rows[0];
    } catch (error) {
        return false;
    }
};

const deleteData = async (id) => {
    try {
        const query = 'DELETE FROM your_table WHERE id = $1 RETURNING *';
        const values = [id];
        const result = await poolQueryWithTrace(query, values);
        return result.rows[0];
    } catch (error) {
        return false;
    }
};

module.exports = {
    selectAll,
    insertData,
    updateData,
    deleteData
};
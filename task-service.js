const { selectAll, insertData } = require('./db-functions');

const createTask = async (taskData) => {
    console.log('Creating task...');
    const result = await insertData(taskData);
    return result;
};

const getAllTasks = async (filter) => {
    console.log('Getting all tasks...');
    const tasks = await selectAll(filter);
    return tasks;
};

const getUserTasksWithDetails = async (userId) => {
    console.log('Getting user tasks with details...');
    const userTasks = await selectAll(userId);
    return userTasks;
};

module.exports = {
    createTask,
    getAllTasks,
    getUserTasksWithDetails
};

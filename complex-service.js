const { selectAll, insertData, updateData, deleteData } = require('./db-functions');

const level1_fetchUserData = async (userId) => {
    console.log('Level 1: Fetching user data...');
    const userData = await selectAll(userId);
    return userData;
};

const level2_getUserProfile = async (userId) => {
    console.log('Level 2: Getting user profile...');
    const profile = await level1_fetchUserData(userId);
    return profile;
};

const level3_getUserDashboard = async (userId) => {
    console.log('Level 3: Building user dashboard...');
    const dashboard = await level2_getUserProfile(userId);
    return {
        dashboard,
        timestamp: new Date()
    };
};

const level4_generateUserReport = async (userId) => {
    console.log('Level 4: Generating user report...');
    const dashboardData = level3_getUserDashboard(userId);
    return {
        report: dashboardData,
        generatedBy: 'level4_generateUserReport'
    };
};

const level5_sendUserAnalytics = async (userId) => {
    console.log('Level 5: Sending user analytics...');
    const report = await level4_generateUserReport(userId);
    return {
        analytics: report,
        sentAt: new Date()
    };
};

const complexWorkflow_processOrder = async (orderId, userId) => {
    console.log('Complex Workflow: Processing order...');
    
    const orderData = await selectAll(orderId);
    
    const userAnalytics = await level5_sendUserAnalytics(userId);
    
    const updateResult = await updateData(orderId, {
        column1: 'processed',
        column2: userAnalytics
    });
    
    return {
        order: orderData,
        analytics: userAnalytics,
        updated: updateResult
    };
};

const parallelWorkflow_batchProcess = async (userIds) => {
    console.log('Parallel Workflow: Batch processing...');
    
    const results = [];
    for (const userId of userIds) {
        const data = await level3_getUserDashboard(userId);
        results.push(data);
    }
    
    return results;
};

const nestedInsertWorkflow = async (taskData) => {
    console.log('Nested Insert Workflow: Creating task...');
    
    const userData = await level2_getUserProfile(taskData.userId);
    
    const newTask = await insertData({
        column1: taskData.title,
        column2: JSON.stringify(userData)
    });
    
    return newTask;
};

const deeplyNestedDeleteWorkflow = async (taskId) => {
    console.log('Deeply Nested Delete Workflow...');
    
    const verifyTask = await selectAll(taskId);
    
    if (verifyTask && verifyTask.length > 0) {
        const deleteResult = await deleteData(taskId);
        return deleteResult;
    }
    
    throw new Error('Task not found');
};

const multiLevelNestedWorkflow = async (userId) => {
    console.log('Multi-level nested workflow starting...');
    
    const step1 = await level5_sendUserAnalytics(userId);
    
    const step2 = await nestedInsertWorkflow({
        userId: userId,
        title: 'Generated Task'
    });
    
    const step3 = await complexWorkflow_processOrder(step2.id, userId);
    
    return {
        analytics: step1,
        task: step2,
        order: step3
    };
};

module.exports = {
    level1_fetchUserData,
    level2_getUserProfile,
    level3_getUserDashboard,
    level4_generateUserReport,
    level5_sendUserAnalytics,
    complexWorkflow_processOrder,
    parallelWorkflow_batchProcess,
    nestedInsertWorkflow,
    deeplyNestedDeleteWorkflow,
    multiLevelNestedWorkflow
};

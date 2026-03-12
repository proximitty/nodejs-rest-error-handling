const express = require('express');
const { selectAll, insertData, updateData, deleteData } = require('./db-functions');
const { createTask, getAllTasks, getUserTasksWithDetails } = require('./task-service');
const {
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
} = require('./complex-service');
const {
    forgottenAwait_level1,
    forgottenAwait_level2,
    mixedAwait_scenario1,
    fireAndForget_workflow,
    partialAwait_deepNesting,
    promiseChainWithoutAwait,
    correctAwait_forComparison
} = require('./forgotten-await-service');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Call Stack Tracing Demo - Check logs/ folder for error logs');
});

app.get('/data', async (req, res) => {
    try {
        const data = await selectAll(req.query.input);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

app.post('/data', async (req, res) => {
    try {
        const result = await insertData(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

app.post('/tasks', async (req, res) => {
    try {
        const result = await createTask(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

app.get('/tasks', async (req, res) => {
    try {
        const tasks = await getAllTasks(req.query.filter);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

app.get('/user-tasks/:userId', async (req, res) => {
    try {
        const tasks = await getUserTasksWithDetails(req.params.userId);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

app.get('/test/level1/:userId', async (req, res) => {
    try {
        const result = await level1_fetchUserData(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/level2/:userId', async (req, res) => {
    try {
        const result = await level2_getUserProfile(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/level3/:userId', async (req, res) => {
    try {
        const result = await level3_getUserDashboard(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/level4/:userId', async (req, res) => {
    try {
        const result = await level4_generateUserReport(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/level5/:userId', async (req, res) => {
    try {
        const result = await level5_sendUserAnalytics(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.post('/test/complex-workflow', async (req, res) => {
    try {
        const { orderId, userId } = req.body;
        const result = await complexWorkflow_processOrder(orderId, userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.post('/test/parallel-workflow', async (req, res) => {
    try {
        const { userIds } = req.body;
        const result = await parallelWorkflow_batchProcess(userIds);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.post('/test/nested-insert', async (req, res) => {
    try {
        const result = await nestedInsertWorkflow(req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.delete('/test/nested-delete/:taskId', async (req, res) => {
    try {
        const result = await deeplyNestedDeleteWorkflow(req.params.taskId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.post('/test/multi-level-workflow', async (req, res) => {
    try {
        const { userId } = req.body;
        const result = await multiLevelNestedWorkflow(userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/forgotten-await-level1/:userId', async (req, res) => {
    try {
        const result = await forgottenAwait_level1(req.params.userId);
        res.json({ message: result, note: 'Check console/logs - error will be unhandled!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/forgotten-await-level2/:userId', async (req, res) => {
    try {
        const result = await forgottenAwait_level2(req.params.userId);
        res.json({ message: result, note: 'Check console/logs - error will be unhandled!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/mixed-await/:userId', async (req, res) => {
    try {
        const result = await mixedAwait_scenario1(req.params.userId);
        res.json({ message: result, note: 'Some queries not awaited - check logs!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/fire-and-forget/:userId', async (req, res) => {
    try {
        const result = await fireAndForget_workflow(req.params.userId);
        res.json({ message: result, note: 'All queries fired without await - check logs!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/partial-await/:userId', async (req, res) => {
    try {
        const result = await partialAwait_deepNesting(req.params.userId);
        res.json({ message: result, note: 'Partial awaits - check logs!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/promise-chain/:userId', async (req, res) => {
    try {
        const result = await promiseChainWithoutAwait(req.params.userId);
        res.json({ message: result, note: 'Promise chain without await - check logs!' });
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

app.get('/test/correct-await/:userId', async (req, res) => {
    try {
        const result = await correctAwait_forComparison(req.params.userId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Check logs for full trace', message: error.message });
    }
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('\n🚨 UNHANDLED PROMISE REJECTION DETECTED! 🚨');
    console.error('This happens when you forget to await a promise that fails.');
    console.error('Reason:', reason);
    console.error('Check the logs for the full call stack trace!\n');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
    console.log('\n=== Test Endpoints ===');
    console.log('GET  /test/level1/:userId - Simple nested call (1 level)');
    console.log('GET  /test/level2/:userId - Nested call (2 levels)');
    console.log('GET  /test/level3/:userId - Nested call (3 levels)');
    console.log('GET  /test/level4/:userId - Nested call (4 levels)');
    console.log('GET  /test/level5/:userId - Deeply nested call (5 levels)');
    console.log('POST /test/complex-workflow - Complex workflow with multiple queries');
    console.log('POST /test/parallel-workflow - Parallel batch processing');
    console.log('POST /test/nested-insert - Nested insert workflow');
    console.log('DELETE /test/nested-delete/:taskId - Nested delete workflow');
    console.log('POST /test/multi-level-workflow - Multi-level nested workflow');
    console.log('\n=== Forgotten Await Tests ===');
    console.log('GET  /test/forgotten-await-level1/:userId - Missing await (1 level)');
    console.log('GET  /test/forgotten-await-level2/:userId - Missing await (2 levels)');
    console.log('GET  /test/mixed-await/:userId - Mixed awaited/non-awaited calls');
    console.log('GET  /test/fire-and-forget/:userId - All queries without await');
    console.log('GET  /test/partial-await/:userId - Partial awaits with nesting');
    console.log('GET  /test/promise-chain/:userId - Promise chain without await');
    console.log('GET  /test/correct-await/:userId - Correct implementation (comparison)');
    console.log('======================\n');
});
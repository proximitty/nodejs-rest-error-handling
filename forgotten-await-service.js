const { selectAll, insertData, updateData } = require('./db-functions');

const forgottenAwait_level1 = async (userId) => {
    console.log('Forgotten Await Level 1: Calling without await...');
    selectAll(userId);
    return 'Function completed without waiting';
};

const forgottenAwait_level2 = async (userId) => {
    console.log('Forgotten Await Level 2: Nested call without await...');
    forgottenAwait_level1(userId);
    return 'Level 2 completed';
};

const mixedAwait_scenario1 = async (userId) => {
    console.log('Mixed Await Scenario 1: Some awaited, some not...');
    
    selectAll(userId);
    
    await insertData({ column1: 'test', column2: 'data' });
    
    return 'Mixed scenario completed';
};

const fireAndForget_workflow = async (userId) => {
    console.log('Fire and Forget Workflow...');
    
    selectAll(userId);
    insertData({ column1: 'fire', column2: 'forget' });
    updateData(userId, { column1: 'update', column2: 'noawait' });
    
    return 'All queries fired without waiting';
};

const partialAwait_deepNesting = async (userId) => {
    console.log('Partial Await Deep Nesting...');
    
    forgottenAwait_level2(userId);
    
    const result = await selectAll('another-user');
    
    return result;
};

const promiseChainWithoutAwait = async (userId) => {
    console.log('Promise Chain Without Await...');
    
    selectAll(userId)
        .then(data => {
            console.log('Data received:', data);
            return insertData({ column1: 'chained', column2: 'data' });
        })
        .then(inserted => {
            console.log('Inserted:', inserted);
        })
        .catch(error => {
            console.error('Error in promise chain:', error.message);
        });
    
    return 'Promise chain started';
};

const correctAwait_forComparison = async (userId) => {
    console.log('Correct Await (For Comparison)...');
    
    const data = await selectAll(userId);
    const inserted = await insertData({ column1: 'correct', column2: 'await' });
    
    return { data, inserted };
};

module.exports = {
    forgottenAwait_level1,
    forgottenAwait_level2,
    mixedAwait_scenario1,
    fireAndForget_workflow,
    partialAwait_deepNesting,
    promiseChainWithoutAwait,
    correctAwait_forComparison
};

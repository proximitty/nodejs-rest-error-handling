- The main reason behind creating this repo is to check whether nested level Callstack can be derived for error log! 

ex: 
1. If a function named "createTask" is an async function and its calling our db function "selectAll"
2. Now selectAll is calling pool.query function!
3. In my another existing code-base repo, we log the errord db query but one single database query might getting called at maybe 1000 places! so how to check from which particular function, the error is coming! Only one file stack path is visible that is db-functions and thats it! 

So we need to check whether its possible to trace whole path with minimal code changes! Please help me to achieve this! how can we do this?

## Solution Implemented ✅

I've implemented a call stack tracing solution with minimal code changes:

### How It Works:

1. **`db-config.js`** - Added `poolQueryWithTrace()` function that:
   - Captures the full call stack before executing the query
   - Filters out irrelevant stack traces (node_modules, internal Node.js)
   - Logs the complete call path when a database error occurs

2. **`db-functions.js`** - Changed from `pool.query()` to `poolQueryWithTrace()`
   - Only ONE line change per function!

3. **Example Error Output:**
```
=== DATABASE ERROR ===
Query: SELECT * FROM your_table WHERE column = $1
Values: [ 'test' ]
Call Stack Trace: createTask (task-service.js:5) -> insertData (db-functions.js:8) -> poolQueryWithTrace (db-config.js:44)
Error: relation "your_table" does not exist
=====================
```

### Testing the Solution:

1. Start the server: `npm start`
2. Make a request to trigger an error:
   - `POST /tasks` - calls `createTask()` -> `insertData()` -> `pool.query()`
   - `GET /user-tasks/123` - calls `getUserTasksWithDetails()` -> `selectAll()` -> `pool.query()`

Now you'll see the **complete call path** showing exactly which function initiated the database query!

### Key Benefits:
- ✅ Minimal code changes (just replace `pool.query` with `poolQueryWithTrace`)
- ✅ Shows the full call stack from controller -> service -> db function
- ✅ Filters out noise (node_modules, internal Node.js functions)
- ✅ Easy to apply to existing codebase
- ✅ **Automatic daily log files** - Creates a new log file for each day (YYYY-MM-DD.log)
- ✅ **Persistent error tracking** - All errors are saved to file AND shown in console

## Enhanced Features ✨

### 1. File Logging with Winston
- Logs are saved in `logs/` directory
- Each day gets its own log file (e.g., `2026-03-12.log`)
- Errors are appended throughout the day
- Both file and console logging enabled

### 2. Complex Nested Functions for Testing
I've created `complex-service.js` with various nesting levels:

**Simple Nesting (1-5 levels):**
- `level1_fetchUserData` → 1 level deep
- `level2_getUserProfile` → 2 levels deep
- `level3_getUserDashboard` → 3 levels deep
- `level4_generateUserReport` → 4 levels deep
- `level5_sendUserAnalytics` → 5 levels deep

**Complex Workflows:**
- `complexWorkflow_processOrder` - Multiple queries in sequence
- `parallelWorkflow_batchProcess` - Batch processing with loops
- `nestedInsertWorkflow` - Nested insert with profile check
- `deeplyNestedDeleteWorkflow` - Delete with verification
- `multiLevelNestedWorkflow` - Combines multiple workflows

### 3. Test Endpoints

Use the `test-requests.http` file to test all scenarios:

```bash
# Start the server
npm start

# Then test any endpoint to see the call stack tracing in action!
```

**Available Test Routes:**
- `GET /test/level1/:userId` - 1 level nesting
- `GET /test/level2/:userId` - 2 levels nesting
- `GET /test/level3/:userId` - 3 levels nesting
- `GET /test/level4/:userId` - 4 levels nesting
- `GET /test/level5/:userId` - 5 levels nesting (DEEPEST!)
- `POST /test/complex-workflow` - Multiple DB calls
- `POST /test/parallel-workflow` - Batch processing
- `POST /test/nested-insert` - Complex insert workflow
- `DELETE /test/nested-delete/:taskId` - Delete workflow
- `POST /test/multi-level-workflow` - Most complex workflow

**Forgotten Await Test Routes (NEW!):**
- `GET /test/forgotten-await-level1/:userId` - Missing await (1 level)
- `GET /test/forgotten-await-level2/:userId` - Missing await (2 levels)
- `GET /test/mixed-await/:userId` - Mixed awaited/non-awaited calls
- `GET /test/fire-and-forget/:userId` - All queries without await
- `GET /test/partial-await/:userId` - Partial awaits with nesting
- `GET /test/promise-chain/:userId` - Promise chain without await
- `GET /test/correct-await/:userId` - Correct implementation (comparison)

### Example Log Output in logs/2026-03-12.log:

```
[2026-03-12 10:30:45] ERROR: 
=== DATABASE ERROR ===
Query: SELECT * FROM your_table WHERE column = $1
Values: ["1234"]
Call Stack Trace: level5_sendUserAnalytics (complex-service.js:30) -> level4_generateUserReport (complex-service.js:23) -> level3_getUserDashboard (complex-service.js:16) -> level2_getUserProfile (complex-service.js:10) -> level1_fetchUserData (complex-service.js:4) -> selectAll (db-functions.js:4) -> poolQueryWithTrace (db-config.js:48)
Error: relation "your_table" does not exist
=====================
```

Now you can see the **COMPLETE 5-LEVEL DEEP** call stack! 🎯

## Postman Collection

Import `postman-collection.json` into Postman to test all endpoints easily:

1. Open Postman
2. Click "Import" button
3. Select `postman-collection.json`
4. All test endpoints will be organized in folders:
   - **Basic Endpoints** - Simple CRUD operations
   - **Task Endpoints** - Task management
   - **Nesting Level Tests (1-5 Levels)** - Test different depths
   - **Complex Workflow Tests** - Advanced scenarios

Each request includes detailed descriptions explaining what it tests and what call stack to expect!

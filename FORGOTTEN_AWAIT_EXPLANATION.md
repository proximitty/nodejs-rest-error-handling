# Forgotten Await Scenarios - Testing Call Stack Tracing

## Quick Answer: YES, it will still work! ✅

Even when you forget to await async functions, the call stack tracing **WILL STILL WORK** because:
1. The Error stack is captured at the moment `poolQueryWithTrace()` is called
2. The stack trace is created synchronously, even if the promise is not awaited
3. The error will be logged with the full call stack

## Important Behavior Differences:

### With `await` (Proper):
- Error is caught by the try-catch block
- Function waits for the result
- Call stack is complete and sequential
- Error can be handled by the caller

### Without `await` (Forgotten):
- Error becomes an **unhandled promise rejection**
- Function returns immediately (doesn't wait)
- Call stack is STILL captured and logged!
- Error cannot be caught by try-catch in the caller
- Node.js will show "UnhandledPromiseRejectionWarning"

## Test Scenarios Created:

### 1. `forgottenAwait_level1` - Missing await (1 level)
```javascript
selectAll(userId);  // No await!
```
**Expected**: Error logged with call stack, but unhandled rejection warning

### 2. `forgottenAwait_level2` - Missing await (2 levels)
```javascript
forgottenAwait_level1(userId);  // No await!
```
**Expected**: Error logged, shows 2-level stack even without await

### 3. `mixedAwait_scenario1` - Mixed awaited/non-awaited
```javascript
selectAll(userId);  // Not awaited
await insertData(...);  // Awaited
```
**Expected**: First query logs error (unhandled), second might succeed

### 4. `fireAndForget_workflow` - All queries without await
```javascript
selectAll(userId);
insertData(...);
updateData(...);
```
**Expected**: All three errors logged with their respective call stacks!

### 5. `partialAwait_deepNesting` - Partial awaits
```javascript
forgottenAwait_level2(userId);  // Not awaited (2 levels deep)
await selectAll('another-user');  // Awaited
```
**Expected**: First shows 2-level stack (unhandled), second error is caught

### 6. `promiseChainWithoutAwait` - Promise chain
```javascript
selectAll(userId)
    .then(...)
    .catch(...)
```
**Expected**: Error caught in .catch(), logged with full stack

### 7. `correctAwait_forComparison` - Correct implementation
```javascript
await selectAll(userId);
await insertData(...);
```
**Expected**: Errors properly caught and handled

## How to Test:

```bash
# Start server
npm start

# Test forgotten await scenarios
curl http://localhost:3000/test/forgotten-await-level1/123
curl http://localhost:3000/test/forgotten-await-level2/456
curl http://localhost:3000/test/mixed-await/789
curl http://localhost:3000/test/fire-and-forget/999
curl http://localhost:3000/test/partial-await/111
curl http://localhost:3000/test/promise-chain/222
curl http://localhost:3000/test/correct-await/333
```

## What You'll See in Logs:

Even without `await`, logs will show:

```
[2026-03-12 10:45:30] ERROR: 
=== DATABASE ERROR ===
Query: SELECT * FROM your_table WHERE column = $1
Values: ["123"]
Call Stack Trace: forgottenAwait_level1 (forgotten-await-service.js:4) -> selectAll (db-functions.js:4) -> poolQueryWithTrace (db-config.js:48)
Error: relation "your_table" does not exist
=====================
```

**PLUS** in console:
```
🚨 UNHANDLED PROMISE REJECTION DETECTED! 🚨
This happens when you forget to await a promise that fails.
```

## Key Takeaway:

✅ **Call stack tracing works even when you forget `await`!**
❌ **But you'll get unhandled promise rejections**
⚠️ **You should always use `await` for proper error handling**

The tracing solution is robust enough to handle both correct and incorrect async/await usage!

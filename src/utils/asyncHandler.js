// const asynchandler = (fn) => (req, res, next) => {}

// Using Promise.resolve() to handle asynchronous operations in Express.js route handlers.

const asynchandler = (requestHandler) => {
    (req, res, next) => {
        // Promise.resolve(requestHandler(req, res, next)).catch(next);
        Promise.resolve(requestHandler(req, res, next)).catch((error) => next(error));
    }

};

export {asynchandler}


/*

--- Using async/await syntax to handle asynchronous operations in Express.js route handlers. 

--- This middleware function takes a function `fn` as an argument and returns a new function that wraps the original function in a try-catch block. 

---If an error occurs during the execution of `fn`, it catches the error and sends a JSON response with the error message and status code.

const asynchandler = (fn) => async(req, res, next) => {
    try{
        await fn(req, res, next)
    }
    catch(error){
        res.status(error.code || 500).json({
            success: false, 
            message: error.message
        })
    }
}
    
*/
//using promises to handle async errors in express route handlers/middlewares                   
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }//Promise.resolve(...) creates (or wraps) a Promise from whatever requestHandler returns
}


export { asyncHandler }




// const asyncHandler = () => {}
// const asyncHandler = (func) => {() => {}}
// const asyncHandler = (func) => async () => {}



//using try catch block to handle async errors in express route handlers/middlewares                                                
// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next)
//     } catch (error) {
//         res.status(err.code || 500).json({
//             success: false,
//             message: err.message
//         })
//     }
// }
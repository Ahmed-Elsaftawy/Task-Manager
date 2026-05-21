class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }

}


const createError = (statusCode, msg) => {
    return new AppError(msg, statusCode)
}


export { createError, AppError }
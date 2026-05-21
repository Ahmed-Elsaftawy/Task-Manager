function wrraperMiddleWare(fn) {
    return (req, res, next) => {
        fn(req, res, next).catch((err) => {
            next(err)
        })
    }
}


export { wrraperMiddleWare as erorrWrapper }
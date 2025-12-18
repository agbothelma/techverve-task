const authorizeRole = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access Denied. You are not allowed to access this endpoint"
            })
        }

        next()
    }
}

export default authorizeRole
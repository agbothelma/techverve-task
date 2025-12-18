import jwt from 'jsonwebtoken'

export const authMiddleware = (req, res, next) => {
    const authenticationHeader = req.headers.authorization;

    if(!authenticationHeader || !authenticationHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Access denied. No Bearer token"})
    }
    
    const token = authenticationHeader.split(' ')[1]

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.user = decodedToken;
        
        next()
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized"})
    }
}
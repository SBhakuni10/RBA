import pkg from 'jsonwebtoken';
const { verify } = pkg;

const verifyUser = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(403).send('A token is required for authentication');
    }

    // Split 'Bearer <token>'
    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(403).send('A token is required for authentication');
    }

    try {
        const decoded = verify(token, process.env.JWT_SECRET);
        req.user = decoded; // now req.user contains decoded info
    } catch (err) {
        return res.status(401).send('Invalid Token');
    }

    return next();
};

export default verifyUser;

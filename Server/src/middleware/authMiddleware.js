const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        //1. Check if the authorization header is present and starts with 'Bearer'
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            return res.status(401).json({ 
                success: false,
                message: 'Not authorized, no token' });
        }

        //2. Extract the token from the authorization header
        const token = authHeader.split(' ')[1];

        //3. Verify the token using jwt.verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //4. Find the user by ID from the decoded token
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ 
                success: false,
                message: 'Not authorized, user not found' });
        }

        //5. Block suspended accounts immidiately
        if (user.isSuspended) {
            return res.status(403).json({ 
                success: false,
                message: 'Account suspended, access denied, contact Admin' });
        };

        //6. Attach the user to the request object for further use in the route handlers
        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({ 
            success: false,
            message: 'Not authorized, token failed' });
    }
}

module.exports = { protect };
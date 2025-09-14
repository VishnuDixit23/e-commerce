const jwt = require('jsonwebtoken');
require('dotenv').config();

const authMiddleware = async (req, res, next) =>{
    try {
        const token = req.header('Authorization')?.replace("Bearer ", "");
        'eg. - Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YTdmNjRjZGJlMzE3ZDljMTNiNjYzMSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3NTU4Mzk3MDAsImV4cCI6MTc1NTg0MzMwMH0.w7gyPCDDDg_uc4GucFw4UyksxwMnG_A7VELiTvMt-vo'
        if(!token){
            return res.status(401).send({ message: "No token provided"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info (id, isAdmin) to request
        next();
    } catch (error) {
        res.status(401).send({ message: "Invalid token"});
    }
};

const adminMiddleware = (req, res, next) =>{
    if (!req.user.isAdmin){
        return res.status(403).send({ message: "Admin access required"});
    }
    next();
};


module.exports = { authMiddleware, adminMiddleware};
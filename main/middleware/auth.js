const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;


function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; //Authorization: Bearer *token*

  if(!token){
    return res.status(401).json({msg : "User not logged in. No token found."});
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if(err){
        return res.status(401).json({msg : "Invalid token"});
    }

    req.user = user;
    next();
  })
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) =>{
    if(!req.user || !req.user.role){
        return res.status(403).json({msg : "No user role defined"});
    }

    if(!allowedRoles.includes(req.user.role)){
        return res.status(403).json({msg : "User not authorized"});
    }
    
    next();
  }
}

module.exports = { authenticateToken, authorizeRoles };
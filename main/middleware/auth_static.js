const jwt = require('jsonwebtoken');
const path = require('path');

const JWT_SECRET = process.env.JWT_SECRET;


function authenticateToken(req, res, next) {
  const token = req.cookies.token;

  if(!token){
    return res.status(401).redirect('/login-page');
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if(err){
        return res.status(401).redirect('/login-page');
    }

    req.user = user;
    next();
  })
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) =>{
    if(!req.user || !req.user.role){
        return res.status(403).sendFile(path.join(__dirname, '../../public/HTML', '403.html'));
    }

    if(!allowedRoles.includes(req.user.role)){
        return res.status(403).sendFile(path.join(__dirname, '../../public/HTML', '403.html'));
    }
    
    next();
  }
}

module.exports = { authenticateToken, authorizeRoles };
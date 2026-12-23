const JWT = require("jsonwebtoken");

function createUserToken(id){
  return JWT.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"});
}

function tokenVerify(token){
    return JWT.verify(token,process.env.JWT_SECRET);
}

module.exports = {createUserToken,tokenVerify};

import jwt from 'jsonwebtoken';
function authOwner(req,res,next){
    const authHeader = req.headers['authorization'];
    const token = authHeader.replace('Bearer ', '');
    if(!token){
        return res.status(401).send('Unauthorized');
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        if(req.user.role !== 'owner'){
            return res.status(403).send('Forbidden');
        }
        next();
    }catch(err){
        console.log(err)
        return res.status(403).send('Forbidden');
    }
}

function authUser(req,res,next){
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.replace('Bearer ', '');
    if(!token){
        return res.status(401).send('Unauthorized');
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
 if(req.user.role !== 'customer'){
            return res.status(403).send('Forbidden');
        }
        next();
    }catch(err){
        console.log(err)
        return res.status(403).send('Forbidden');
    }
}

export {authOwner, authUser}
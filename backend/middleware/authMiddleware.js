const {verifyToken}=require("../utils/jwt");

exports.verifyuser=(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authheader){
            return res.status(401).json({
                success:false,
                message:"Token is required"
            });
        }
        const token=authHeader.split(" ")[1];
        const decoded=verifyToken(token);
        req.user=decoded;
        next();
    }catch(error){
        res.status(401).json({
            success:false,
            message:"Invalid token"
        });
    }
}


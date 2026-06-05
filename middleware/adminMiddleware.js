// module.exports = (req,res,next)=>{

//     if(req.user.role !== "admin")
//     {
//         return res.status(403).json({
//             message:"Access Denied"
//         });
//     }

//     next();
// };

const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin Access Only",
    });
  }

  next();
};

module.exports = adminMiddleware;

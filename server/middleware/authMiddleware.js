/* JWT Authentication Middleware */
/* 
Iska kaam hoga:
1. Request se JWT token read karna.
2. Token verify karna.
3. Valid user ki ID req.user mein attach karna.
4. Invalid token par request reject karna.
 */




import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        // Get token from request headers
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

          // Bearer token => .split("")[1] => token 
        // Extract token
        const token = authHeader.split(" ")[1]; // yeha toekn aa jayega . 

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user information to request  // login in user ki information ahi ye .
        // Verified user ki information request ke saath attach ho jayegi.
        req.user = decoded;

        // Ab request aage controller par jayegi.
        next(); // ye route ke ander middleWear ka ander jo bhi hoga na uska call kr dega Automatically . 

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
};

export default authMiddleware;



// /* 
// Concept ki req.user ma kasa attach krta hai 
// 


/* 

const token = jwt.sign(
    {
        id: user._id,
        email: user.email,
        role: user.role
    },
    process.env.JWT_SECRET
);


Is token ke andar payload kuch aisa hota hai:
{
    id: "12345",
    email: "arpit@gmail.com",
    role: "admin"
}


2. Ab middleware mein kya ho raha hai?
// Verify token
const decoded = jwt.verify(token, process.env.JWT_SECRET);

// Attach user information to request
req.user = decoded;


const decoded = jwt.verify(token, process.env.JWT_SECRET);


- jwt.verify() token check karta hai.
- Check karta hai ki token valid hai ya nahi.
- Check karta hai ki token expire toh nahi hua.
- Check karta hai ki token correct secret se sign hua tha ya nahi.
Agar sab correct hai, toh ye token ka payload return karta hai.

Ab:
decoded = {
    id: "12345",
    email: "arpit@gmail.com",
    role: "admin"
};


Line 2:
req.user = decoded;


Yahan hum decoded information ko Express ke req object ke andar user property mein attach kar dete hain.

Matlab ab:
req.user = {
    id: "12345",
    email: "arpit@gmail.com",
    role: "admin"
};


*/
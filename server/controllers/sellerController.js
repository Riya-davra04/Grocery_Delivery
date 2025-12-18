import JWT from 'jsonwebtoken'
import Admin from '../models/Admin.js'
//Login Seller : / api/seller/login

export const sellerLogin = async(req,res)=>{
    try {
        const{ email , password} = req.body;

    if(password === process.env.SELLER_PASSWORD && email === process.env.SELLER_EMAIL){
        const token = JWT.sign({email},process.env.JWT_SECRET,{expiresIn:'7d'});

        res.cookie('sellerToken', token , {
            httpOnly : true, 
            secure : process.env.NODE_ENV === 'production' , 
            sameSite : process.env.NODE_ENV === 'production' ? 'none' : 'lax' , 
            maxAge : 7 * 24 * 60 * 60 * 1000 , 
        });

        return res.json({ success :true , message : "Logged In "});

    }
    else{
        return res.json({success :false , message : "Invalid Credentials "})
    }
    } catch (error) {
        console.log(error.message);
        
        res.json({success : false ,  message : error.message});
    }
}


// Seller isAuth : /api/seller/is-auth
export const isSellerAuth = async(req,res)=>{
    try {
        return res.json({success:true})
    } catch (error) {
        console.log(error.message);
        
        res.json({success : false ,  message : error.message});
    }
}


// Logout Seller : /api/seller/logout

export const sellerLogout = async (req,res) =>{
    try {
        res.clearCookie('sellerToken',{
            httpOnly:true,
            secure:process.env.NODE_ENV === 'production',
            sameSite:process.env.NODE_ENV === 'production' ? 'none' : 'lax' ,
        });

        return res.json({success:true , message:"Logged Out"})
    } catch (error) {
        console.log(error.message);
        
        res.json({success : false ,  message : error.message});
    }
}

// List registered users (from Admin collection) : /api/seller/users
export const listRegisteredUsers = async (req, res) => {
    try {
        const users = await Admin.find({}).sort({ createdAt: -1 })
        return res.json({ success: true, users })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

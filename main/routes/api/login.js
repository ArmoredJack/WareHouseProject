const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');
const jwt = require('jsonwebtoken');


const JWT_SECRET = process.env.JWT_SECRET;

router.post('/', async (req,res) => {
    const params = req.body;
    const insertValues = [params.username, params.password];
    const authQuery = "SELECT USERNAME, ROLE, EMAIL FROM PEOPLE WHERE USERNAME = $1 AND PASSWORD = $2";
    try{
        const authCheck = await db.query(authQuery, insertValues);
        console.log(authCheck.rowCount);
        if(authCheck.rowCount==0){
            throw new Error("Wrong credentials");
        }
        else{
            const queryUser = authCheck.rows[0];

            const user = {
                username : queryUser.username,
                role : queryUser.role,
                email : queryUser.email
            };
            
            const token = jwt.sign(user, JWT_SECRET, {
                expiresIn: '1d'
            });

            res.cookie('token', token, {
                httpOnly: true,
                sameSite: 'lax',
                maxAge: 24 * 60 * 60 * 1000
            })

            res.status(200).json({msg : "Login successful", token : token});

        }
    }  
    catch(error){
        res.status(401).json({msg : error.message});
    }
})


module.exports = router;
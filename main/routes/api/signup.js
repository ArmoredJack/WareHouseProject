const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');



router.post('/', async (req,res) => {
    const params = req.body;
    const insertValues = [params.username, params.password, params.role, params.email];
    const checkIfAlreadyExists = "SELECT 1 FROM PEOPLE WHERE USERNAME = $1";
    const checkIfRoleExists = "SELECT 1 FROM ROLES WHERE NAME = $1";
    const newUserQuery = "INSERT INTO PEOPLE(username, password, role, email) VALUES($1, $2, $3, $4) RETURNING *";
    const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,4}$/;
    //add a username and password regex

    try{
        const check_1 = await db.query(checkIfAlreadyExists, [params.username]);
        const check_2 = await db.query(checkIfRoleExists, [params.role]);

        if(check_1.rowCount > 0){
            throw new Error("User already exists");
        }
        if(check_2.rowCount == 0){
            throw new Error("Role does not exist");
        }
        if(!emailRegex.test(params.email)){
            throw new Error("Invalid email");
        }

        const queryResult = await db.query(newUserQuery, insertValues);
        if(queryResult.rowCount>0){
            res.status(200).json({msg : "User created successfully"});
        }
    }
    catch(error){
        res.status(400).json({msg : error.message});
    }
})


module.exports = router;
const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');


router.post('/', async (req, res)=>{
  console.log(req.body);
  const params = req.body;
  const description = [params.description];
  const insertQuery = 'INSERT INTO public.category (descr) VALUES ($1) RETURNING *';
  const checkExistingCategoryQuery = 'SELECT 1 FROM category WHERE descr = $1';
  try{
    const check_1 = await db.query(checkExistingCategoryQuery, description);
    if(check_1.rowCount>0){
      throw new Error("Category already exists");
    }
    const r = await db.query(insertQuery, description);
    res.json({msg : "Added new category"});
  }
  catch(err){
    console.log(err.stack);
    res.status(400).json({msg: err.message});
  }
})


module.exports = router;

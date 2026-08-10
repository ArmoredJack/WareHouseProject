const express = require('express');
const router = express.Router();
const path = require('path');
const db = require('../../db');
const { authenticateToken, authorizeRoles } = require('../../middleware/auth');


router.delete('/', authenticateToken, authorizeRoles('admin'), async (req,res)=>{
  const {id} = req.query;
  const deleteQuery = 'DELETE FROM public.subcategory WHERE id= $1';
  const checkRelatedProducts = 'SELECT 1 FROM public.product WHERE subcategory_id = $1';
  try{
    const check_1 = await db.query(checkRelatedProducts, [id]);
    if(check_1.rowCount>0){
      throw new Error("Related products exists");
    }
    if(id==null || id==''){
      throw new Error("No parameter specified");
    }
    const query_res = await db.query(deleteQuery, [id]);
    if(query_res.rowCount>0){
      res.status(204).json({msg : "Successfully deleted"});
    }
    else{
      res.status(406).json({msg : "No subcategory with the specified id exists"});
    }
  }
  catch(err){
    console.log(err.stack);
    res.status(400).json({msg : err.message});
  }
});



//add new subcategory
router.post('/', authenticateToken, authorizeRoles('admin'), async (req, res)=>{
  console.log(req.body);
  const params = req.body;
  const description = [params.description];
  const insertQuery = 'INSERT INTO public.subcategory (descr) VALUES ($1) RETURNING *';
  const checkExistingSubcategoryQuery = 'SELECT 1 FROM subcategory WHERE descr = $1';
  try{
    const check_1 = await db.query(checkExistingSubcategoryQuery, description);
    if(check_1.rowCount>0){
      throw new Error("Subcategory already exists");
    }
    const r = await db.query(insertQuery, description);
    res.json({msg : "Added new subcategory"});
  }
  catch(err){
    console.log(err.stack);
    res.status(400).json({msg: err.message});
  }
})

router.put('/', authenticateToken, authorizeRoles('admin'), async(req, res)=>{
  console.log(req.body);
  const params = req.body;
  const id = [params.id];
  const description = [params.description];
  const checkExistingSubcategoryQuery = 'SELECT 1 FROM subcategory WHERE id = $1';
  const modifyQuery = 'UPDATE public.subcategory SET descr= $1 WHERE id = $2';
  try{
    const check_1 = await db.query(checkExistingSubcategoryQuery,  id);
    if(check_1.rowCount == 0){
      throw new Error("Subcategory with id "+id+ " does not exist");
    }
    const r = await db.query(modifyQuery, [params.description, params.id]);
    res.json({msg : "Subcategory correctly modified"});
  }
  catch(err){
    console.log(err.stack);
    res.status(400).json({msg : err.message});
  }
})




module.exports = router;
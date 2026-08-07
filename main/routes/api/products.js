const express = require('express');
const router = express.Router();
const db = require('../../db');
const path = require('path');
const {authenticateToken, authorizeRoles} = require('../../middleware/auth');


//add new product
router.post('/', authenticateToken, authorizeRoles('admin'), async (req, res) =>{
  console.log(req.body);
  const params = req.body;
  const insertValues = [params.brand, params.name, params.category, params.subcategory, params.quantity, params.position, params. barcode];
  const insertQuery = 'INSERT INTO product(brand, prodname, category_id, subcategory_id, quantity, position_id, barcode)  VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *';
  const checkIfAlreadyExists = 'SELECT 1 FROM product WHERE prodname = $1';
  const checkCategoryQuery = 'SELECT 1 FROM category WHERE id = $1';
  const checkSubCategoryQuery = 'SELECT 1 FROM subcategory WHERE id = $1';
  const checkPositionQuery = 'SELECT 1 FROM position WHERE id = $1';
  

  try {
    const check_1 = await db.query(checkCategoryQuery, [params.category]);
    const check_2 = await db.query(checkSubCategoryQuery, [params.subcategory]);
    const check_3 = await db.query(checkPositionQuery, [params.position]);
    const check_4 = await db.query(checkIfAlreadyExists, [params.name]);
    console.log(check_4, " ", params.name);
    if(check_1.rowCount==0){
      throw new Error("Category does not exist"); 
    }
    if(check_2.rowCount == 0){
      throw new Error("Sub category does not exist");
    }
    if(check_3.rowCount == 0){
      throw new Error("Position does not exist");
    }
    if(check_4.rowCount> 0){
      throw new Error("Product already exists");
    }
    const r = await db.query(insertQuery, insertValues);
    res.json({msg : 'Added new product!'});
  } catch (err) {
    console.error('Errore durante l\'inserimento:', err.stack);
    res.status(400).json({msg : err.message});
  }
});

module.exports = router;


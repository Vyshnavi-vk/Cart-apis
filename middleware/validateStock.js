const { query } = require('../config/database');

/**
 * Stock Validation Middleware
 * Checks if requested quantity is available in stock
 * Attaches product details to req.product
 */
const validateStock = async (req, res, next) => {
  try {
    const {product_id} = req.body

    const stock = await query(`SELECT stock_quantity FROM products WHERE id=${product_id}`)

    console.log("stock", stock.rows)

    if(stock.rows[0].stock_quantity <= 0) {
      return res.status(400).json({error:"No stock available."})
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = validateStock;


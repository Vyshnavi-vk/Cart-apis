const { query, getClient } = require('../config/database');

/**
 * Add product to cart
 * POST /api/cart/items
 */
const addToCart = async (req, res, next) => {
  const {user_id, product_id, quantity} = req.body
  try {
    // TODO: Implement add to cart logic
    // 1. Get or create active cart for user
    // 2. Check if item already exists in cart
    // 3. Update quantity or insert new item
    // 4. Store price_at_addition
    // 5. Return updated cart with all items

    let cart

    cart = await query(`SELECT * FROM carts WHERE user_id=${user_id}`)

    if(!cart.rows.length) {
      cart = await query(`INSERT INTO carts(user_id) values(${user_id})`)
    }

    const product = await query(`SELECT * FROM products WHERE id=${product_id}`)

    if(!product.rows.length) {
      return res.status(404).json({error:"Product not found."})
    }

    if(product.rows[0].stock_quantity <= 0) {
      return res.status(400).json({error:"No stock available."})
    }

    const cart_id =cart.rows[0].id
    const price_at_addition = product.rows[0].price

    const existingItem = await query(`SELECT * FROM cart_items where cart_id=${cart_id} AND product_id=${product_id}`)

    if(existingItem.rows.length > 0) {
      await query(`UPDATE cart_items SET quantity = (${existingItem.rows[0].quantity} + 1) WHERE cart_id=${cart_id}`)
    }else {
      await query(`INSERT INTO cart_items(cart_id, product_id, quantity, price_at_addition) values(${cart_id}, ${product_id}, ${quantity}, ${price_at_addition})`)
    }

    const result = await query(`SELECT * FROM cart_items WHERE cart_id=${cart_id}`)

    res.status(200).json({result:result.rows})
    // res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Calculate discount for cart
 * POST /api/cart/:cartId/calculate-discount
 */
const calculateDiscount = async (req, res, next) => {
  try {
    // TODO: Implement discount calculation
    // Rules:
    // 1. Bulk Discount: total quantity >= 10, apply 10% discount
    // 2. Category Discount: 3+ electronics items, apply 15% on electronics
    // 3. Cart Value Discount: cart total > $200, apply $25 flat discount
    // 4. Apply highest single discount only (no stacking)
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Get active cart for user
 * GET /api/cart/:userId/active
 */
const getActiveCart = async (req, res, next) => {
  const {userId} = req.params

  if(!userId) {
    return res.status(400).json({error:"User Id is required."})
  }
  try {
    // TODO: Implement optimized cart retrieval
    // - Use JOIN to avoid N+1 query problem
    // - Return cart even if empty
    // - Single database call

    const result = await query(
      `select product_id, product_name as p.name, product_price as p.price, price_at_addition as ci.price_at_addition,
      quantity as ci.quantity
      stock_available as p.stock_quantity
      item_count as (select count(*) from ci)
      total as (select sum(ci.price_at_addition) from ci)
      from carts c 
      inner join cart_items ci on ci.cart_id = c.id
      inner join products p on p.id = c.product_id
      `
    )

    res.status(200).json({result:result.rows})
    
    // res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Validate inventory for cart items
 * POST /api/cart/validate-inventory
 */
const validateInventory = async (req, res, next) => {
  try {
    // TODO: Implement inventory validation
    // - Check all items in cart have sufficient stock
    // - Return list of out-of-stock or low-stock items
    // - Use efficient single query with aggregation
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

/**
 * Checkout cart and create order
 * POST /api/cart/:cartId/checkout
 */
const checkout = async (req, res, next) => {
  try {
    // TODO: Implement checkout with transaction
    // Steps:
    // 1. Validate all items have sufficient stock
    // 2. Calculate final amount with discount
    // 3. Create order record
    // 4. Reduce stock quantity for each product
    // 5. Update cart status to 'checked_out'
    // Use database transaction - rollback if any step fails
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addToCart,
  calculateDiscount,
  getActiveCart,
  validateInventory,
  checkout
};


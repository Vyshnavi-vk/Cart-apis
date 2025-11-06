/**
 * Request Validation Middleware
 * Validates add-to-cart request body
 */
const validateRequest = (req, res, next) => {
  try {
    const {user_id, product_id, quantity} = req.body

    if(!user_id || !product_id || !quantity) {
      return res.status(400).json({error:"Missing required fields."})
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = validateRequest;


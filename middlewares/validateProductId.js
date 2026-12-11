// Validates that :id is a positive integer
export const validateProductId = (req, res, next) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID. ID must be a positive integer.",
    });
  }

  req.productId = Number(id);
  next();
};
export const validateProduct = (req, res, next) => {
  const { name, price, image, description, category} = req.body;

  if (!name || typeof name !== 'string' || name.trim() === "") {
    return res.status(400).json({ message: "Name is required and must be a non-empty string" });
  }

  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ message: "Price must be greater than 0" });
  }

  if (!image || typeof image !== 'string' || image.trim() === "") {
    return res.status(400).json({ message: "Image is required and must not be empty" });
  }

  if (!description || typeof description !== "string" || description.trim().length < 10) {
    return res.status(400).json({ message: "Description must be at least 10 characters long" });
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    return res.status(400).json({ message: "Category is required and must be a non-empty string" });
  }
  next();
}
const express = require("express");
const cors = require("cors");
const inventory = require("./data/inventory.json");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/search", (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  const hasMin = minPrice !== undefined && minPrice !== "";
  const hasMax = maxPrice !== undefined && maxPrice !== "";

  const parsedMin = hasMin ? Number(minPrice) : null;
  const parsedMax = hasMax ? Number(maxPrice) : null;

  if ((hasMin && Number.isNaN(parsedMin)) || (hasMax && Number.isNaN(parsedMax))) {
    return res.status(400).json({ message: "Price filters must be valid numbers." });
  }

  if (hasMin && hasMax && parsedMin > parsedMax) {
    return res
      .status(400)
      .json({ message: "Minimum price cannot be higher than maximum." });
  }

  let filtered = [...inventory];

  if (q && q.trim() !== "") {
    const searchText = q.trim().toLowerCase();
    filtered = filtered.filter((item) =>
      item.productName.toLowerCase().includes(searchText),
    );
  }

  if (category && category.trim() !== "") {
    const selectedCategory = category.trim().toLowerCase();
    filtered = filtered.filter(
      (item) => item.category.toLowerCase() === selectedCategory,
    );
  }

  if (hasMin) {
    filtered = filtered.filter((item) => Number(item.price) >= parsedMin);
  }

  if (hasMax) {
    filtered = filtered.filter((item) => Number(item.price) <= parsedMax);
  }

  return res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Inventory search API running on http://localhost:${PORT}`);
});

// src/api/productApi.js

const DASHBOARD_URL = "http://localhost/skicare_dashboard";
const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";

export const getProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/products.php`);

    if (!response.ok) {
      throw new Error("Cannot fetch products");
    }

    const data = await response.json();

    return data.map((item) => {
      let imageUrl = null;

      if (item.image_url) {
        if (item.image_url.startsWith("http")) {
          imageUrl = item.image_url;
        } else {
          imageUrl = `${DASHBOARD_URL}/assets/uploads/${item.image_url}`;
        }
      }

      return {
        id: Number(item.id),
        title: item.name,
        description: item.description || "",
        price: Number(item.price),
        stock: Number(item.stock),
        image: imageUrl,
        // 👇 យក category_name ដែលទាញមកពី JOIN
        category: item.category_name || "Skincare",
        isBestSeller: item.is_best_seller == 1,
        isMonthlyBest: item.is_monthly_best == 1,
        created_at: item.created_at, // សម្រាប់ New Arrivals
      };
    });
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

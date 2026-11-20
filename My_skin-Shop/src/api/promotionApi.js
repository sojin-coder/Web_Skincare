// src/api/promotionApi.js

const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";

export const getPromotions = async () => {
  try {
    const response = await fetch(`${API_URL}/get_active_promotions.php`);

    const text = await response.text();

    console.log("Promotions API Status:", response.status);
    console.log("Promotions API Response:", text);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("Promotions API Error:", error);
    return [];
  }
};

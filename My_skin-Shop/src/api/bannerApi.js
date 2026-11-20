// src/api/bannerApi.js

const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";

/**
 * ទាញយក Banners
 * @param {string} page - ទំព័រ (home, products, promotions...)
 * @param {string} type - ប្រភេទ (hero, middle, footer...)
 */
export const getBanners = async (page = null, type = null) => {
  try {
    // បង្កើត URL ជាមួយ Query String
    let url = `${API_URL}/banners_api.php`;
    const params = [];
    if (page) params.push(`page=${encodeURIComponent(page)}`);
    if (type) params.push(`type=${encodeURIComponent(type)}`);
    if (params.length > 0) url += `?${params.join("&")}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Cannot fetch banners");

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Banners API Error:", error);
    return [];
  }
};

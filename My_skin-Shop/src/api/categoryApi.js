// src/api/categoryApi.js
const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";

export const getCategories = async () => {
  try {
    const response = await fetch(`${API_URL}/get_categories.php`);
    if (!response.ok) throw new Error("Cannot fetch categories");

    // 👈 ពិនិត្យមើលថាតើ Response មានអត្ថបទឬអត់ មុនពេលបំប្លែងជា JSON
    const text = await response.text();
    if (!text) return []; // ប្រសិនបើទទេ ត្រឡប់ Array ទទេវិញ

    return JSON.parse(text);
  } catch (error) {
    console.error("Categories API Error:", error);
    return [];
  }
};

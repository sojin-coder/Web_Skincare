// src/Admin/api/settingApi.js

const API_URL = "http://localhost/my_skincare/Web_skincare/my_skincare_api";

export const getSettings = async () => {
  try {
    const response = await fetch(`${API_URL}/settings.php`);
    if (!response.ok) throw new Error("Cannot fetch settings");

    const data = await response.json();
    console.log("ទម្រង់ទិន្នន័យពី API:", data); // មើលក្នុង Console ដើម្បីដឹងថាវាជាអ្វី

    // ពិនិត្យមើលថាតើ data ជា Array ឬអត់
    if (Array.isArray(data)) {
      // បើជា Array យើងបំលែងវាទៅជា Object
      return data.reduce((acc, item) => {
        acc[item.setting_key] = item.setting_value;
        return acc;
      }, {});
    } else if (typeof data === "object" && data !== null) {
      // បើវាជា Object ស្រាប់ (ដូចជា API បានបំលែងរួច) យើងយកវាទៅប្រើតែម្តង
      return data;
    }

    return null;
  } catch (error) {
    console.error("Settings API Error:", error);
    return null;
  }
};

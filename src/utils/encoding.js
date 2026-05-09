/**
 * Encodes bouquet data to a base64 string
 * @param {Object} data - { flowers: [], letter: "" }
 * @returns {string} encoded string
 */
export const encodeBouquet = (data) => {
  try {
    const jsonString = JSON.stringify(data);
    return btoa(unescape(encodeURIComponent(jsonString)));
  } catch (e) {
    console.error("Failed to encode bouquet data", e);
    return "";
  }
};

/**
 * Decodes base64 string back to bouquet data
 * @param {string} encodedData 
 * @returns {Object|null}
 */
export const decodeBouquet = (encodedData) => {
  try {
    const jsonString = decodeURIComponent(escape(atob(encodedData)));
    return JSON.parse(jsonString);
  } catch (e) {
    console.error("Failed to decode bouquet data", e);
    return null;
  }
};

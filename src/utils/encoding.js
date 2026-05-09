import LZString from 'lz-string';

/**
 * Encodes bouquet data to a compressed URL-safe string
 * @param {Object} data - { flowers: [], wrapper: "", letter: "" }
 * @returns {string} encoded string
 */
export const encodeBouquet = (data) => {
  try {
    // Use short keys to save space
    const compact = {
      f: data.flowers,
      w: data.wrapper,
      l: data.letter
    };
    return LZString.compressToEncodedURIComponent(JSON.stringify(compact));
  } catch (e) {
    console.error("Failed to encode bouquet data", e);
    return "";
  }
};

/**
 * Decodes compressed string back to bouquet data
 * @param {string} encodedData 
 * @returns {Object|null}
 */
export const decodeBouquet = (encodedData) => {
  try {
    // 1. Try new LZString format
    const decompressed = LZString.decompressFromEncodedURIComponent(encodedData);
    if (decompressed) {
      try {
        const compact = JSON.parse(decompressed);
        // Map back from short keys if they exist, otherwise use as is
        return {
          flowers: compact.f || compact.flowers,
          wrapper: compact.w || compact.wrapper,
          letter: compact.l || compact.letter
        };
      } catch (e) {
        // Not valid JSON, might be old format
      }
    }

    // 2. Fallback to old Base64 format
    const jsonString = decodeURIComponent(escape(atob(encodedData)));
    return JSON.parse(jsonString);
  } catch (e) {
    console.error("Failed to decode bouquet data", e);
    return null;
  }
};

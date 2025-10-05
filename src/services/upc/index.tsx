export const getUPCFromApi = UPC => {
  return fetch('https://us.openfoodfacts.org/api/v0/product/' + UPC)
    .then(response => response.json())
    .then(async json => {
      if (json?.code) {
        const result = json?.product || [];
        return {
          brand_name: result?.brands || '',
          item_name: result?.product_name || '',
          images: result?.image_url || '',
          item_id: result?._id || 0,
          carb: result?.nutriments?.carbohydrates || 0,
          fat: result?.nutriments?.fat || 0,
          protein: result?.nutriments?.proteins || 0,
          protein_grams: result?.serving_quantity || 0,
          carb_grams: result?.serving_quantity || 0,
          fat_grams: result?.serving_quantity || 0,
          category: 0,
        };
      }
      return false;
    })
    .catch(error => {
      console.error(error);
      return false;
    });
};

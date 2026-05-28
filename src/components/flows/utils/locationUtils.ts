import { LocationItem, SearchResult, mockItems } from "../constants/locationData";

export const getStockStatusColor = (quantity: number) => {
  if (quantity === 0) return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
  if (quantity < 10) return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
  return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
};

export const getStockStatusText = (quantity: number) => {
  if (quantity === 0) return "Out of Stock";
  if (quantity < 10) return "Low Stock";
  return "In Stock";
};

export const searchItems = async (query: string): Promise<SearchResult[]> => {
  if (!query.trim()) {
    return [];
  }

  // Simulate search API call
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const results = mockItems
    .map(item => {
      const skuMatch = item.sku.toLowerCase().includes(query.toLowerCase());
      const nameMatch = item.name.toLowerCase().includes(query.toLowerCase());
      const exactMatch = item.sku.toLowerCase() === query.toLowerCase();
      
      let confidence = 0;
      if (exactMatch) confidence = 100;
      else if (skuMatch) confidence = 80;
      else if (nameMatch) confidence = 60;
      
      return {
        item,
        exactMatch,
        confidence
      };
    })
    .filter(result => result.confidence > 0)
    .sort((a, b) => b.confidence - a.confidence);
  
  return results;
};

export const CATEGORY_ORDER = ['Starters', 'Main Dish', 'Desserts', 'Drinks'];

export const MENU_ITEMS = [
  { id: 1, category: 'Starters', name: 'Greek Salad', description: 'Tomatoes, cucumber, red onion, olives, feta and oregano dressing', price: 12.0, imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80', featured: true, sortOrder: 1 },
  { id: 2, category: 'Starters', name: 'Bruschetta Trio', description: 'Grilled sourdough with tomato-basil, mushroom and ricotta toppings', price: 9.5, imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80', featured: false, sortOrder: 2 },
  { id: 3, category: 'Starters', name: 'Pumpkin Soup', description: 'Roasted pumpkin, coconut cream, toasted seeds', price: 8.0, imageUrl: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600&q=80', featured: false, sortOrder: 3 },
  { id: 4, category: 'Main Dish', name: 'Grilled Salmon', description: 'Atlantic salmon, lemon butter, asparagus and baby potatoes', price: 24.0, imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80', featured: true, sortOrder: 1 },
  { id: 5, category: 'Main Dish', name: 'Buddha Bowl', description: 'Quinoa, chickpeas, avocado, roasted vegetables, tahini', price: 16.0, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80', featured: true, sortOrder: 2 },
  { id: 6, category: 'Main Dish', name: 'Ribeye Steak', description: 'Dry-aged ribeye, chimichurri, grilled greens', price: 32.0, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', featured: false, sortOrder: 3 },
  { id: 7, category: 'Main Dish', name: 'Pasta Primavera', description: 'Fresh pasta, seasonal vegetables, parmesan, olive oil', price: 15.0, imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80', featured: false, sortOrder: 4 },
  { id: 8, category: 'Desserts', name: 'Berry Cheesecake', description: 'Baked vanilla cheesecake with forest berries', price: 8.5, imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80', featured: true, sortOrder: 1 },
  { id: 9, category: 'Desserts', name: 'Chocolate Fondant', description: 'Warm dark chocolate cake, vanilla ice cream', price: 9.0, imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80', featured: false, sortOrder: 2 },
  { id: 10, category: 'Drinks', name: 'Green Detox Smoothie', description: 'Spinach, apple, banana, ginger, lime', price: 6.0, imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&q=80', featured: false, sortOrder: 1 },
  { id: 11, category: 'Drinks', name: 'Fresh Lemonade', description: 'Lemon, mint, cane sugar, sparkling water', price: 4.5, imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80', featured: false, sortOrder: 2 },
];

const categoryRank = (c) => (CATEGORY_ORDER.indexOf(c) + 1) || 99;

export function getFeatured(limit = 4) {
  return MENU_ITEMS.filter((i) => i.featured)
    .sort((a, b) => categoryRank(a.category) - categoryRank(b.category) || a.sortOrder - b.sortOrder)
    .slice(0, limit);
}

export function getMenuGroups() {
  const groups = {};
  for (const item of [...MENU_ITEMS].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))) {
    (groups[item.category] ||= []).push(item);
  }
  return Object.keys(groups)
    .sort((a, b) => categoryRank(a) - categoryRank(b))
    .map((category) => ({ category, items: groups[category] }));
}

export const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

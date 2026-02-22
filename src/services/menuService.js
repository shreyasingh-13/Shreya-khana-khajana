// Menu service - returns menu items with optional filtering

import { MENU_ITEMS } from '../utils/constants';

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch all menu items (simulates API call).
 */
export const fetchMenuItems = async () => {
    await delay();
    return MENU_ITEMS;
};

/**
 * Fetch menu items filtered by category.
 * @param {string} category - 'All' | 'Veg' | 'Non-Veg' | 'Dessert' | 'Drinks'
 */
export const fetchMenuByCategory = async (category) => {
    await delay();
    if (category === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === category);
};

/**
 * Get a single item by id.
 */
export const fetchItemById = async (id) => {
    await delay(200);
    return MENU_ITEMS.find((item) => item.id === Number(id)) || null;
};

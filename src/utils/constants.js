// App-wide constants

export const APP_NAME = 'Shreya Khana Khajana';
export const APP_TAGLINE = 'Authentic Flavors, Every Day';

// Local storage keys
export const AUTH_KEY = 'skk_user';
export const CART_KEY = 'skk_cart';

// Food categories
export const CATEGORIES = ['All', 'Veg', 'Non-Veg', 'Dessert', 'Drinks'];

// Menu items data with real Unsplash image URLs
export const MENU_ITEMS = [
    // --- Veg ---
    {
        id: 1,
        name: 'Paneer Butter Masala',
        description: 'Creamy cottage cheese in rich tomato-butter gravy with aromatic spices.',
        price: 260,
        category: 'Veg',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80',
        rating: 4.8,
    },
    {
        id: 2,
        name: 'Dal Makhani',
        description: 'Slow-cooked black lentils in buttery tomato sauce, best with naan.',
        price: 220,
        category: 'Veg',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
        rating: 4.7,
    },
    {
        id: 3,
        name: 'Veg Biryani',
        description: 'Fragrant basmati rice layered with seasonal vegetables and saffron.',
        price: 250,
        category: 'Veg',
        image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=400&q=80',
        rating: 4.6,
    },
    {
        id: 4,
        name: 'Aloo Paratha',
        description: 'Whole wheat flatbread stuffed with spiced mashed potato, served with butter.',
        price: 120,
        category: 'Veg',
        image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&q=80',
        rating: 4.5,
    },
    // --- Non-Veg ---
    {
        id: 5,
        name: 'Butter Chicken',
        description: 'Tender chicken in velvety tomato-cream sauce, a classic North Indian dish.',
        price: 320,
        category: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80',
        rating: 4.9,
    },
    {
        id: 6,
        name: 'Chicken Biryani',
        description: 'Juicy chicken pieces slow-cooked with basmati rice and whole spices.',
        price: 300,
        category: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
        rating: 4.8,
    },
    {
        id: 7,
        name: 'Mutton Rogan Josh',
        description: 'Kashmiri lamb curry with bold spices and crimson-red gravy.',
        price: 380,
        category: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=80',
        rating: 4.7,
    },
    {
        id: 8,
        name: 'Fish Curry',
        description: 'Coastal fish cooked in tangy coconut-tomato gravy with curry leaves.',
        price: 340,
        category: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&q=80',
        rating: 4.5,
    },
    // --- Dessert ---
    {
        id: 9,
        name: 'Gulab Jamun',
        description: 'Soft milk-solid dumplings soaked in rose-cardamom syrup. Served warm.',
        price: 90,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1666239130942-c519d8f16af3?w=400&q=80',
        rating: 4.9,
    },
    {
        id: 10,
        name: 'Mango Kulfi',
        description: 'Traditional Indian ice cream made with condensed milk and real mango pulp.',
        price: 110,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&q=80',
        rating: 4.7,
    },
    {
        id: 11,
        name: 'Rasmalai',
        description: 'Spongy cottage cheese patties in chilled saffron-cardamom milk.',
        price: 130,
        category: 'Dessert',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
        rating: 4.8,
    },
    // --- Drinks ---
    {
        id: 12,
        name: 'Mango Lassi',
        description: 'Thick, creamy yogurt drink blended with fresh Alphonso mango.',
        price: 80,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80',
        rating: 4.8,
    },
    {
        id: 13,
        name: 'Masala Chai',
        description: 'Classic Indian spiced tea with ginger, cardamom, and cinnamon.',
        price: 50,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80',
        rating: 4.6,
    },
    {
        id: 14,
        name: 'Nimbu Pani',
        description: 'Refreshing Indian lemonade with roasted cumin and black salt.',
        price: 60,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80',
        rating: 4.5,
    },
];

import { ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QUANTITY } from './actions';

// Initial state with 6 plants in 3 categories
const initialState = {
  cart: [],
  plants: [
    {
      id: 1,
      name: "Snake Plant",
      price: 29.99,
      category: "Low Light",
      image: "/images/snake-plant.jpg",
      description: "Perfect for beginners, thrives in low light."
    },
    {
      id: 2, 
      name: "Fiddle Leaf Fig",
      price: 49.99,
      category: "Bright Light",
      image: "/images/fiddle-leaf.jpg",
      description: "Popular statement plant for bright spaces."
    },
    {
      id: 3,
      name: "Monstera Deliciosa",
      price: 39.99,
      category: "Medium Light", 
      image: "/images/monstera.jpg",
      description: "Iconic split-leaf plant."
    },
    {
      id: 4,
      name: "Pothos",
      price: 19.99,
      category: "Low Light",
      image: "/images/pothos.jpg",
      description: "Easy-care trailing plant."
    },
    {
      id: 5,
      name: "ZZ Plant",
      price: 34.99,
      category: "Low Light",
      image: "/images/zz-plant.jpg",
      description: "Extremely drought tolerant."
    },
    {
      id: 6,
      name: "Rubber Plant",
      price: 44.99,
      category: "Bright Light",
      image: "/images/rubber-plant.jpg",
      description: "Beautiful glossy leaves."
    }
  ]
};

// Root reducer to handle all state updates
const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case UPDATE_QUANTITY:
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.plantId
            ? { ...item, quantity: Math.max(0, item.quantity + action.payload.change) }
            : item
        ).filter(item => item.quantity > 0)
      };

    default:
      return state;
  }
};

export default rootReducer;

// Action types for cart operations
export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';

// Action creator to add plant to cart
export const addToCart = (plant) => ({
  type: ADD_TO_CART,
  payload: plant
});

// Action creator to remove plant from cart
export const removeFromCart = (plantId) => ({
  type: REMOVE_FROM_CART,
  payload: plantId
});

// Action creator to update plant quantity in cart
export const updateQuantity = (plantId, change) => ({
  type: UPDATE_QUANTITY,
  payload: { plantId, change }
});

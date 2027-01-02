import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaTrash,
  FaShoppingCart
} from "react-icons/fa";


import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

const Wishlist = () => {

  const {
    wishlist,
    toggleWishlist
  } = useContext(WishlistContext);


  const { setCart } = useContext(CartContext);


  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

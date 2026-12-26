import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";
import hero3 from "../assets/hero3.png";

const Hero = () => {

    const slides = [
        {
            smallText: "- NEW COLLECTION -",
            title: "Get The Perfectly Hydrated Skin",
            description:
                "Made using clean, non-toxic ingredients, our products are designed for everyone.",
            image: hero1,
        },

        {
            smallText: "- NATURAL BEAUTY -",
            title: "Glow Naturally Every Single Day",
            description:
                "Discover skincare made with simple and effective ingredients for your skin.",
            image: hero2,
        },

        {
            smallText: "- SPECIAL COLLECTION -",
            title: "Beauty That Feels Like You",
            description:
                "Give your skin the care it deserves with our premium skincare collection.",
            image: hero3,
        },
    ];


import { px } from "motion/react";
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: "20px",
                lg: "80px",
            },
            screens: {
                sm: "375px",
                md: "768px",
                lg: "1200px",
            },
        },
        screens: {
            sm: "375px",
            md: "768px",
            lg: "1200px",
        },
        extend: {
            backgroundImage: {
              bannerImg:  "url('../assets/images/bg.jpeg')",
            },
           colors: {
        'cowboy-beige-light': '#fefcf8', // The core background color
        'cowboy-beige-dark': '#f5f0e3',  // Slightly darker for the subtle gradient edge
        'cowboy-dark': '#1e1e1e', // Color for the main CTA button
      },
      backgroundImage: {
        // Custom background for the section to replicate the visual gradient
        'cowboy-radial': 'radial-gradient(at 70% 30%, var(--tw-color-cowboy-beige-light), var(--tw-color-cowboy-beige-dark))',
      }
        },
    },
    plugins: [],
};
export default config;

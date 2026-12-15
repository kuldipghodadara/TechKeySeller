const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "postcss-preset-env": {
      features: {
        "oklab-function": true,
        "color-mix": true,
        "nesting-rules": true,
        "custom-properties": false,
      },
      autoprefixer: {
        flexbox: "no-2009",
      },
      stage: 2,
    },
  },
};

export default config;

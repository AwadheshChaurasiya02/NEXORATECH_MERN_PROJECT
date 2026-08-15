const mongoose = require("mongoose");

const sampleListings = [
  {
    title: "Dell XPS 13",
    description: "Intel Core Ultra 7 processor, 16GB RAM, 1TB SSD, InfinityEdge display.",
    image:{
      url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
      filename:"filename"
    },
    actualPrice: 124999,
    discountPrice: 114999,
    totalItems: 18,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "Samsung Galaxy S25 Ultra",
    description: "6.9-inch AMOLED display, 256GB storage, 200MP camera, Snapdragon processor.",
    image:{
      url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      filename:"filename"
    },
    actualPrice: 129999,
    discountPrice: 119999,
    totalItems: 40,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "iPhone 17 Pro",
    description: "A19 Pro chip, 256GB storage, ProMotion display, advanced camera system.",
    image:{
      url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",
      filename:"filename"
    }, 
    actualPrice: 149900,
    discountPrice: 139900,
    totalItems: 30,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "Sony WH-1000XM6 Headphones",
    description: "Premium wireless noise-cancelling headphones with 40-hour battery life.",
    image:{
      url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      filename:"filename"
    },
    actualPrice: 34999,
    discountPrice: 29999,
    totalItems: 50,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "JBL Flip 7 Bluetooth Speaker",
    description: "Portable waterproof Bluetooth speaker with deep bass and 16-hour playback.",
     image:{
      url: "https://images.unsplash.com/photo-1589003077984-894e133dabab",
      filename:"filename"
    }, 
    actualPrice: 14999,
    discountPrice: 12499,
    totalItems: 60,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "Apple Watch Series 11",
    description: "Advanced fitness tracking, ECG monitoring, GPS, and Retina display.",
    image:{
      url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      filename:"filename"
    }, 
    actualPrice: 49999,
    discountPrice: 45999,
    totalItems: 35,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "Samsung Galaxy Watch Ultra",
    description: "AMOLED smartwatch with GPS, heart rate monitoring, and rugged design.",
    image:{
      url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
      filename:"filename"
    }, 
    actualPrice: 42999,
    discountPrice: 38999,
    totalItems: 22,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "Lenovo Legion Pro 7",
    description: "Gaming laptop with Intel Core i9, RTX 4080, 32GB RAM, 1TB SSD.",
    image:{
      url: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
      filename:"filename"
    },
    actualPrice: 239999,
    discountPrice: 219999,
    totalItems: 12,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  },
  {
    title: "OnePlus 15 Pro",
    description: "6.8-inch AMOLED display, 512GB storage, Snapdragon flagship processor.",
    image:{
      url: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
      filename:"filename"
    },
    actualPrice: 79999,
    discountPrice: 72999,
    totalItems: 45,
    owner: new mongoose.Types.ObjectId("6a7a760e31401f8f4cdc0efa")
  }
];

module.exports = { sampleListings };
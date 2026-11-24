import { Imobile } from "../model/mobile.Model";

export const mobilesArray : Imobile[] = [
  {
    mobileId: "MOB101",
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 129999,
    discount: 10,
    rating:5,
    ram: "12GB",
    storage: "256GB",
    color: "Titanium Black",
    description: "Premium smartphone with advanced camera and powerful performance.",
    features: [
      "200MP Camera",
      "AMOLED Display",
      "S Pen Support",
      "5G Connectivity",
      "Fast Charging"
    ],
    isAvailable: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHDw5yKBPdAWr-VaxDfF_mJEjUPpk5ciW80nHZ7SOvaQ&s=10"
  },
  {
    mobileId: "MOB102",
    brand: "Apple",
    model: "iPhone 16 Pro",
    price: 119999,
    discount: 5,
    rating:4,
    ram: "8GB",
    storage: "256GB",
    color: "Desert Titanium",
    description: "Powerful iPhone with professional camera capabilities.",
    features: [
      "48MP Camera",
      "A18 Pro Chip",
      "Face ID",
      "Dynamic Island",
      "Wireless Charging"
    ],
    isAvailable: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN34uzeitxVtkIhWxZZ5Gb5hiiCKFJ-khUx0AtK9FHqA&s=10"
  },
  {
    mobileId: "MOB103",
    brand: "OnePlus",
    model: "OnePlus 12",
    price: 64999,
    discount: 12,
    rating: 3,
    ram: "16GB",
    storage: "512GB",
    color: "Emerald Green",
    description: "High-performance smartphone with fast charging.",
    features: [
      "50MP Camera",
      "120Hz AMOLED Display",
      "Snapdragon Processor",
      "100W Fast Charging",
      "5G Connectivity"
    ],
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
  },
  {
    mobileId: "MOB104",
    brand: "Vivo",
    model: "Vivo V30 Pro",
    price: 41999,
    discount: 8,
    rating: 2,
    ram: "12GB",
    storage: "256GB",
    color: "Andaman Blue",
    description: "Stylish smartphone designed for photography lovers.",
    features: [
      "ZEISS Camera",
      "AMOLED Display",
      "Portrait Photography",
      "Fast Charging",
      "5G Connectivity"
    ],
    isAvailable: true,
    image: ""
  },
  {
    mobileId: "MOB105",
    brand: "Xiaomi",
    model: "Xiaomi 14",
    price: 69999,
    discount: 15,
    rating:4,
    ram: "12GB",
    storage: "512GB",
    color: "Black",
    description: "Flagship smartphone with excellent performance.",
    features: [
      "Leica Camera",
      "120Hz Display",
      "Snapdragon Processor",
      "Wireless Charging",
      "5G Connectivity"
    ],
    isAvailable: false,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  }
];
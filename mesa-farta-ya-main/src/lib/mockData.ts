import bagMix from "@/assets/bag-mix.jpg";
import bagBakery from "@/assets/bag-bakery.jpg";
import bagProduce from "@/assets/bag-produce.jpg";
import bagMeal from "@/assets/bag-meal.jpg";

export type Bag = {
  id: string;
  store: string;
  storeType: string;
  title: string;
  description: string;
  image: string;
  originalPrice: number;
  price: number;
  pickupWindow: string;
  distanceKm: number;
  rating: number;
  available: number;
  category: "Padaria" | "Hortifruti" | "Mercado" | "Restaurante";
};

export const bags: Bag[] = [
  {
    id: "1",
    store: "Padaria Bom Pão",
    storeType: "Padaria artesanal",
    title: "Sacola Surpresa de Padaria",
    description: "Pães, bolos e doces do dia que sobraram. Frescos, mas precisam ser consumidos rápido.",
    image: bagBakery,
    originalPrice: 45,
    price: 14.9,
    pickupWindow: "Hoje, 18h–20h",
    distanceKm: 0.8,
    rating: 4.8,
    available: 3,
    category: "Padaria",
  },
  {
    id: "2",
    store: "Hortifruti Verdejar",
    storeType: "Mercado de bairro",
    title: "Sacola de Frutas e Legumes",
    description: "Itens com pequenos defeitos visuais — sabor e qualidade intactos.",
    image: bagProduce,
    originalPrice: 32,
    price: 9.9,
    pickupWindow: "Amanhã, 9h–12h",
    distanceKm: 1.4,
    rating: 4.7,
    available: 5,
    category: "Hortifruti",
  },
  {
    id: "3",
    store: "Atacadão Central",
    storeType: "Atacadão",
    title: "Sacola Mista de Mercado",
    description: "Mix de produtos próximos da validade: laticínios, grãos e enlatados.",
    image: bagMix,
    originalPrice: 70,
    price: 24.9,
    pickupWindow: "Hoje, 19h–21h",
    distanceKm: 2.1,
    rating: 4.6,
    available: 2,
    category: "Mercado",
  },
  {
    id: "4",
    store: "Cantina Bloco 7",
    storeType: "Restaurante caseiro",
    title: "Marmita do Dia",
    description: "Prato feito do almoço que não foi vendido. Arroz, feijão, proteína e salada.",
    image: bagMeal,
    originalPrice: 28,
    price: 12,
    pickupWindow: "Hoje, 14h–15h30",
    distanceKm: 0.5,
    rating: 4.9,
    available: 4,
    category: "Restaurante",
  },
];

export const categories: { label: Bag["category"] | "Todas"; icon: string }[] = [
  { label: "Todas", icon: "🍽️" },
  { label: "Padaria", icon: "🥖" },
  { label: "Hortifruti", icon: "🥦" },
  { label: "Mercado", icon: "🛒" },
  { label: "Restaurante", icon: "🍱" },
];

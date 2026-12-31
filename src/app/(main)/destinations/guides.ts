import { popularDestinations } from "@/components/home/popular"

export const guides = [
  ...popularDestinations.map(({ name, image }) => ({
    destination: name, image, country: name === "Bali" ? "Indonesia" : "India", packageCount: 0,
  })),
  {
    destination: "Rishikesh",
    country: "India",
    image: "https://images.unsplash.com/photo-1545638870-1554aa52c587?w=800&q=80",
    packageCount: 0,
  },


  {
    destination: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    packageCount: 0,
  },
  {
    destination: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
    packageCount: 0,
  },
  {
    destination: "Swiss Alps",
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80",
    packageCount: 0,
  },
]

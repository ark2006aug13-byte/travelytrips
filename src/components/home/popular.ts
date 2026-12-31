export const popularDestinations = [
  ["Manali", "Himachal Pradesh", "1626621341517-bbf3d9990a23"],
  ["Goa", "Beach paradise", "1512343879784-a960bf40e7f2"],
  ["Jaipur", "Royal Rajasthan", "1599661046289-e31897846e41"],
  ["Kerala", "Backwaters", "1602216056096-3b40cc0c9944"],
  ["Kashmir", "Himalayan valleys", "1595815771614-ade9d652a65d"],
  ["Bali", "Indonesia", "1537996194471-e657df975ab4"],
].map(([name, subtitle, photo]) => ({
  name,
  subtitle,
  image: `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=800&q=80`,
}))

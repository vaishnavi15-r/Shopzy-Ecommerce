
const coupons = [
  {
    code: "SAVE10",
    title: "Get 10% OFF",
    description: "Save 10% on your order.",
    type: "percentage",
    value: 10,
    maxDiscount: 200,
    minOrder: 999,
  },
  {
    code: "FLAT100",
    title: "Flat ₹100 OFF",
    description: "Get ₹100 off on orders above ₹1,499.",
    type: "flat",
    value: 100,
    minOrder: 1499,
  },
  {
    code: "WELCOME15",
    title: "Welcome Offer",
    description: "Get 15% OFF up to ₹300.",
    type: "percentage",
    value: 15,
    maxDiscount: 300,
    minOrder: 1999,
  },
  {
    code: "SHOP50",
    title: "Flat ₹50 OFF",
    description: "Enjoy ₹50 off on your shopping.",
    type: "flat",
    value: 50,
    minOrder: 499,
  },
  {
    code: "BIGDEAL",
    title: "Get 20% OFF",
    description: "Get 20% off up to ₹500.",
    type: "percentage",
    value: 20,
    maxDiscount: 500,
    minOrder: 2499,
  },
];

export default coupons;

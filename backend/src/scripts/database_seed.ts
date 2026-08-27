import connectDB from "../config/db";
import products from "../data/products.json";
import Product from "../models/Product";

const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Data seeded successfully");
    process.exit(0);
  } catch (error: any) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();

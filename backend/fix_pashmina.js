import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uri = process.env.MONGO_URI;

mongoose.connect(uri)
  .then(async () => {
    console.log('MongoDB connected');
    try {
      // 1. Upload the image
      const result = await cloudinary.uploader.upload('uploads/pashmina.jpg', {
        folder: 'craftconnect_uploads'
      });
      console.log('Uploaded to Cloudinary:', result.secure_url);

      // 2. Update the DB
      const Product = mongoose.model('Product', new mongoose.Schema({ name: String, imageUrl: String }), 'products');
      
      const updateRes = await Product.updateOne(
        { name: { $regex: /Pashmina/i } },
        { $set: { imageUrl: result.secure_url } }
      );
      
      console.log('DB Update result:', updateRes);
      process.exit(0);
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

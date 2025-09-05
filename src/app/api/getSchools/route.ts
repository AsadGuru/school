
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

const SchoolSchema = new mongoose.Schema({
  name: String,
  address: String,
  city: String,
  state: String,
  contact: Number,
  image: String,
  email_id: String,
});

const School = mongoose.models.School || mongoose.model('School', SchoolSchema);

const connectDB = async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect('process.env.MONGODB_URI');
  }
};

export async function GET() {
  await connectDB();
  const schools = await School.find({});
  return NextResponse.json(schools);
}
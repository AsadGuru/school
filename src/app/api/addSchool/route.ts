import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import multer from 'multer';
import { NextRequest } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';


const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const upload = multer({ storage });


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
    await mongoose.connect(process.env.MONGODB_URI || '');
  }
};


export async function POST(req: NextRequest) {
  try {
    await connectDB();


    const formData = await req.formData();
    const name = formData.get('name')?.toString();
    const address = formData.get('address')?.toString();
    const city = formData.get('city')?.toString();
    const state = formData.get('state')?.toString();
    const contact = parseInt(formData.get('contact')?.toString() || '0', 10);
    const email_id = formData.get('email_id')?.toString();
    const image = formData.get('image')?.toString();

    
    if (!name || !address || !city || !state || !contact || !email_id || !image) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    
    const newSchool = new School({ name, address, city, state, contact, email_id, image });
    await newSchool.save();

    return NextResponse.json({ message: 'School added successfully' });
  } catch (error) {
    console.error('Error in addSchool API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
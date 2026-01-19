import mongoose from 'mongoose';


export const connectDB = async () => {

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(conn.connection.host, 'DB');
  } catch (error) {
    console.log(error.message, 'Error while connection to db');
    process.exit(1);
  }
};

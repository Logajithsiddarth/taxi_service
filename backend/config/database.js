import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taxi-booking';
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000, // Increased timeout
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    
    if (error.message.includes('authentication failed') || error.message.includes('bad auth')) {
      console.error('\n🔍 Authentication Failed - Please check:');
      console.error('1. Username is correct in MongoDB Atlas');
      console.error('2. Password is correct and properly URL-encoded');
      console.error('3. Database user exists in MongoDB Atlas → Database Access');
      console.error('\n💡 Common password encoding issues:');
      console.error('   - @ should be %40');
      console.error('   - $ should be %24');
      console.error('   - # should be %23');
      console.error('   - & should be %26');
      console.error('\n📝 Example: If password is "Siddarth@$$007":');
      console.error('   Encoded: Siddarth%40%24%24%24007');
      console.error('\n🔧 Solution: Reset password in MongoDB Atlas or fix encoding');
    } else {
      console.error('Please check:');
      console.error('1. MongoDB is running (if using local MongoDB)');
      console.error('2. MONGODB_URI in .env file is correct');
      console.error('3. Network connection is available (if using MongoDB Atlas)');
    }
    throw error;
  }
};

export default connectDB;


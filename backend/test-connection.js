// Test MongoDB connection
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  const mongoURI = process.env.MONGODB_URI;
  console.log('Testing connection with URI:', mongoURI.replace(/:[^:@]+@/, ':****@')); // Hide password
  
  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('✅ Connection successful!');
    console.log(`Connected to: ${mongoose.connection.host}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('\n🔍 Authentication Error - Possible issues:');
      console.log('1. Username is incorrect');
      console.log('2. Password is incorrect or not properly URL-encoded');
      console.log('3. Database user doesn\'t exist in MongoDB Atlas');
      console.log('\n💡 Solutions:');
      console.log('1. Go to MongoDB Atlas → Database Access');
      console.log('2. Check if user "siddarthlogajith" exists');
      console.log('3. If password has special characters, make sure they are URL-encoded:');
      console.log('   - @ = %40');
      console.log('   - $ = %24');
      console.log('   - # = %23');
      console.log('   - & = %26');
      console.log('   - + = %2B');
      console.log('   - / = %2F');
      console.log('   - = = %3D');
      console.log('   - ? = %3F');
      console.log('\n4. Or reset the password in MongoDB Atlas and update .env file');
    }
    process.exit(1);
  }
};

testConnection();

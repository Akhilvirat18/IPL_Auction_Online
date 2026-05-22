const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error('MONGO_URI not found in .env');
    process.exit(1);
}

// Models
const AuctionRoom = require('./models/AuctionRoom');
const ActiveRoom = require('./models/ActiveRoom');
const AuctionTransaction = require('./models/AuctionTransaction');

async function cleanup() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        console.log('Cleaning up collections...');
        const roomResult = await AuctionRoom.deleteMany({});
        const activeResult = await ActiveRoom.deleteMany({});
        const transResult = await AuctionTransaction.deleteMany({});

        console.log(`- Deleted ${roomResult.deletedCount} rooms from AuctionRoom`);
        console.log(`- Deleted ${activeResult.deletedCount} rooms from ActiveRoom`);
        console.log(`- Deleted ${transResult.deletedCount} transactions from AuctionTransaction`);

        console.log('Cleanup complete. Start fresh!');
        process.exit(0);
    } catch (err) {
        console.error('Cleanup failed:', err);
        process.exit(1);
    }
}

cleanup();

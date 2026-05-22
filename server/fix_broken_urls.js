const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function fixBrokenUrls() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        
        const brokenUrl = 'https://img1.hscicdn.com/image/upload/f_auto';
        let totalFixed = 0;

        for (const coll of collections) {
            const result = await db.collection(coll.name).updateMany(
                {
                    $or: [
                        { image_path: brokenUrl },
                        { imagepath: brokenUrl },
                        { photoUrl: brokenUrl }
                    ]
                },
                {
                    $set: {
                        image_path: null,
                        imagepath: null,
                        photoUrl: null
                    }
                }
            );
            
            if (result.modifiedCount > 0) {
                console.log(`[FIX] Updated ${result.modifiedCount} documents in ${coll.name}`);
                totalFixed += result.modifiedCount;
            }
        }

        console.log(`\n[SUCCESS] Fixed ${totalFixed} broken image URLs across all collections.`);
        process.exit(0);
    } catch (err) {
        console.error('[ERROR] Fix failed:', err.message);
        process.exit(1);
    }
}

fixBrokenUrls();

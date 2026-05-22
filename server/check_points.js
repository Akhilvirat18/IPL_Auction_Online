require('dotenv').config();
const mongoose = require('mongoose');
const Player = require('./models/Player');

mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI)
  .then(async () => {
    console.log("Connected to DB");
    const aggregation = await Player.aggregate([
      {
        $group: {
          _id: "$poolName",
          totalPlayers: { $sum: 1 },
          playersWithPoints: {
            $sum: {
              $cond: [{ $gt: ["$points", 0] }, 1, 0]
            }
          },
          avgPoints: { $avg: "$points" }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    console.log(JSON.stringify(aggregation, null, 2));
    process.exit(0);
  })
  .catch(err => {
    console.error("DB Connection error:", err);
    process.exit(1);
  });

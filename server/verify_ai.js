
require('dotenv').config();
const aiRating = require('./services/aiRating');

const mockTeams = [
    {
        id: 'team_mumbai',
        name: 'Mumbai Indians',
        playersAcquired: [
            { id: '1', name: 'Rohit Sharma', role: 'Batter', nationality: 'India' },
            { id: '2', name: 'Jasprit Bumrah', role: 'Bowler', nationality: 'India' },
            { id: '3', name: 'Suryakumar Yadav', role: 'Batter', nationality: 'India' },
            { id: '4', name: 'Hardik Pandya', role: 'All-Rounder', nationality: 'India' },
            { id: '5', name: 'Tim David', role: 'Batter', nationality: 'Australia' },
            { id: '6', name: 'Ishan Kishan', role: 'Wicketkeeper', nationality: 'India' },
            { id: '7', name: 'Tilak Varma', role: 'Batter', nationality: 'India' },
            { id: '8', name: 'Gerald Coetzee', role: 'Bowler', nationality: 'South Africa' },
            { id: '9', name: 'Piyush Chawla', role: 'Bowler', nationality: 'India' },
            { id: '10', name: 'Akash Madhwal', role: 'Bowler', nationality: 'India' },
            { id: '11', name: 'Naman Dhir', role: 'Batter', nationality: 'India' },
            { id: '12', name: 'Romario Shepherd', role: 'All-Rounder', nationality: 'West Indies' },
            { id: '13', name: 'Shams Mulani', role: 'All-Rounder', nationality: 'India' },
            { id: '14', name: 'Nehal Wadhera', role: 'Batter', nationality: 'India' },
            { id: '15', name: 'Luke Wood', role: 'Bowler', nationality: 'England' },
            { id: '16', name: 'Mohammad Nabi', role: 'All-Rounder', nationality: 'Afghanistan' },
            { id: '17', name: 'Arjun Tendulkar', role: 'Bowler', nationality: 'India' },
            { id: '18', name: 'Shreyas Gopal', role: 'Bowler', nationality: 'India' }
        ]
    }
];

async function test() {
    console.log('--- Testing Production AI Pipeline ---');
    try {
        console.log('Sending evaluation request (will trigger selection internally)...');
        const startTime = Date.now();
        const results = await aiRating.evaluateAllTeams(mockTeams);
        console.log(`Finished in ${Date.now() - startTime}ms`);

        console.log('\n--- Result Payload ---');
        console.log(JSON.stringify(results[0].evaluation, null, 2));
        
        if (results[0].evaluation && results[0].evaluation.overallScore > 0) {
            console.log('\n✅ TEST PASSED: Full Selection -> Evaluation pipeline successful');
        } else {
            console.log('\n❌ TEST FAILED: Result data incomplete');
        }
    } catch (err) {
        console.error('\n❌ TEST ERROR:', err.message);
        process.exit(1);
    }
}

test();

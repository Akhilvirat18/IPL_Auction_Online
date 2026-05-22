require('dotenv').config();
const aiRating = require('./services/aiRating');

const mockTeams = [
    {
        id: 'team_mumbai',
        name: 'Mumbai Indians',
        currentPurse: 500,
        playersAcquired: [
            { id: '1', name: 'Rohit Sharma', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 1800 },
            { id: '2', name: 'Jasprit Bumrah', role: 'Bowler', nationality: 'India', isOverseas: false, boughtFor: 1800 },
            { id: '3', name: 'Suryakumar Yadav', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 1500 },
            { id: '4', name: 'Hardik Pandya', role: 'All-Rounder', nationality: 'India', isOverseas: false, boughtFor: 1500 },
            { id: '5', name: 'Tim David', role: 'Batter', nationality: 'Australia', isOverseas: true, boughtFor: 800 },
            { id: '6', name: 'Ishan Kishan', role: 'Wicketkeeper', nationality: 'India', isOverseas: false, boughtFor: 1200 },
            { id: '7', name: 'Tilak Varma', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 500 },
            { id: '8', name: 'Gerald Coetzee', role: 'Bowler', nationality: 'South Africa', isOverseas: true, boughtFor: 500 },
            { id: '9', name: 'Piyush Chawla', role: 'Bowler', nationality: 'India', isOverseas: false, boughtFor: 200 },
            { id: '10', name: 'Akash Madhwal', role: 'Bowler', nationality: 'India', isOverseas: false, boughtFor: 200 },
            { id: '11', name: 'Naman Dhir', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 100 },
            { id: '12', name: 'Romario Shepherd', role: 'All-Rounder', nationality: 'West Indies', isOverseas: true, boughtFor: 100 },
            { id: '13', name: 'Mohammad Nabi', role: 'All-Rounder', nationality: 'Afghanistan', isOverseas: true, boughtFor: 100 },
            { id: '14', name: 'Nehal Wadhera', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 50 },
            { id: '15', name: 'Shams Mulani', role: 'All-Rounder', nationality: 'India', isOverseas: false, boughtFor: 50 }
        ]
    },
    {
        id: 'team_csk',
        name: 'Chennai Super Kings',
        currentPurse: 400,
        playersAcquired: [
            { id: '21', name: 'MS Dhoni', role: 'Wicketkeeper', nationality: 'India', isOverseas: false, boughtFor: 1200 },
            { id: '22', name: 'Ravindra Jadeja', role: 'All-Rounder', nationality: 'India', isOverseas: false, boughtFor: 1600 },
            { id: '23', name: 'Ruturaj Gaikwad', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 1800 },
            { id: '24', name: 'Matheesha Pathirana', role: 'Bowler', nationality: 'Sri Lanka', isOverseas: true, boughtFor: 1200 },
            { id: '25', name: 'Daryl Mitchell', role: 'All-Rounder', nationality: 'New Zealand', isOverseas: true, boughtFor: 1400 },
            { id: '26', name: 'Shivam Dube', role: 'All-Rounder', nationality: 'India', isOverseas: false, boughtFor: 800 },
            { id: '27', name: 'Rachin Ravindra', role: 'All-Rounder', nationality: 'New Zealand', isOverseas: true, boughtFor: 700 },
            { id: '28', name: 'Deepak Chahar', role: 'Bowler', nationality: 'India', isOverseas: false, boughtFor: 600 },
            { id: '29', name: 'Maheesh Theekshana', role: 'Bowler', nationality: 'Sri Lanka', isOverseas: true, boughtFor: 500 },
            { id: '30', name: 'Sameer Rizvi', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 400 },
            { id: '31', name: 'Tushar Deshpande', role: 'Bowler', nationality: 'India', isOverseas: false, boughtFor: 300 },
            { id: '32', name: 'Mustafizur Rahman', role: 'Bowler', nationality: 'Bangladesh', isOverseas: true, boughtFor: 200 },
            { id: '33', name: 'Ajinkya Rahane', role: 'Batter', nationality: 'India', isOverseas: false, boughtFor: 100 },
            { id: '34', name: 'Shardul Thakur', role: 'All-Rounder', nationality: 'India', isOverseas: false, boughtFor: 300 },
            { id: '35', name: 'Moeen Ali', role: 'All-Rounder', nationality: 'England', isOverseas: true, boughtFor: 200 }
        ]
    }
];

async function testBatch() {
    console.log('--- Testing Unified Batch AI Pipeline ---');
    console.log(`Teams in batch: ${mockTeams.length}`);
    
    try {
        const startTime = Date.now();
        const results = await aiRating.evaluateAllTeams(mockTeams);
        console.log(`\nBatch completed in ${((Date.now() - startTime)/1000).toFixed(2)}s`);

        results.forEach(res => {
            console.log(`\n========================================`);
            console.log(`TEAM: ${res.teamName || res.teamId}`);
            console.log(`SCORE: ${res.evaluation?.score}/100`);
            console.log(`TITLE PROBABILITY: ${res.evaluation?.titleProbability}`);
            console.log(`----------------------------------------`);
            console.log(`BEST XI: ${res.bestXI?.playing11?.join(', ')}`);
            console.log(`BEST IMPACT: ${res.bestXI?.impactPlayers?.join(', ')}`);
            console.log(`----------------------------------------`);
            console.log(`HOME XI: ${res.homeXI?.playing11?.join(', ')}`);
            console.log(`HOME IMPACT: ${res.homeXI?.impactPlayers?.join(', ')}`);
            console.log(`----------------------------------------`);
            console.log(`AWAY XI: ${res.awayXI?.playing11?.join(', ')}`);
            console.log(`AWAY IMPACT: ${res.awayXI?.impactPlayers?.join(', ')}`);
            console.log(`----------------------------------------`);
            console.log(`BATTING ANALYSIS: ${res.evaluation?.analysis?.batting_narrative}`);
            console.log(`BOWLING ANALYSIS: ${res.evaluation?.analysis?.bowling_narrative}`);
            console.log(`TACTICAL BALANCE: ${res.evaluation?.analysis?.tactical_balance}`);
            console.log(`KEY RISKS: ${res.evaluation?.analysis?.key_risks_and_fixes}`);
            console.log(`========================================\n`);
        });

        if (results.length === mockTeams.length && results[0].evaluation?.analysis?.batting_narrative) {
            console.log('✅ TEST PASSED: Unified batch results are valid and detailed.');
        } else {
            console.log('❌ TEST FAILED: Pipeline returned incomplete results.');
        }

    } catch (err) {
        console.error('\n❌ FATAL TEST ERROR:', err.message);
        process.exit(1);
    }
}

testBatch();

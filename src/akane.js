// Import nessesary discord.js modules
const { Client, GatewayIntentBits } = require('discord.js');

// Import necessary modules
const path = require('path');

// Import Bot Token
const { akaneConfig } = require(path.join(__dirname, './config/config.json'));

// Create a new client with necessary intents
const akane = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.MessageContent
    ]
});

// Function to start Akane
async function startAkane() {
    
    // Check if token is available
    if (!akaneConfig.token) {
        console.error('[Error] Bot Token not found in config.json');
        process.exit(1);
    }

    // Start Akane
    await akane.login(akaneConfig.token);
}

// Run function to start Akane
startAkane();
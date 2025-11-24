const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Bot ist online als ${client.user.tag}`);
});

client.on("messageCreate", async message => {
  if (message.author.bot) return;

  if (message.content.toLowerCase() === "/verify") {
    message.reply(
`Rewards to claim;
🫶🏻
Hello there!!🫶🏻
If you wanna get verified, you have to go to the "Verify" channel right on top of all server channels on your screen!! (No Access) you're gonna have to enter your email and roblox username in order to make it work, and then go to Volleyball Legends 「🤖」 bot-commands`
    );
  }
});

client.login(process.env.TOKEN);

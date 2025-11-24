const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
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

    const embed = new EmbedBuilder()
      .setTitle("Rewards to claim 🫶🏻")
      .setDescription(
`Hello there!! 🫶🏻

If you wanna get verified, you have to go to the **"Verify"** channel right on top of all server channels on your screen!  
*(No Access)*

You're gonna have to enter your **email** and **Roblox username** in order to make it work.

After that, go to **Volleyball Legends「🤖」 bot-commands** to finish the process.`
      )
      .setColor("#ff66cc")
      .setFooter({ text: "Verification System" })
      .setTimestamp();

    message.reply({ embeds: [embed] });
  }
});

client.login(process.env.TOKEN);

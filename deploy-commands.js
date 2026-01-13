
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const TOKEN = process.env.BOT_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const commands = [
  new SlashCommandBuilder()
    .setName("calc")
    .setDescription("USDT-only profit calculator")
    .addNumberOption(o => o.setName("seller_usdt").setDescription("Seller USDT").setRequired(true))
    .addNumberOption(o => o.setName("seller_rate").setDescription("Seller rate (₹)").setRequired(true))
    .addNumberOption(o => o.setName("buyer_rate").setDescription("Buyer rate (₹)").setRequired(true))
    .addNumberOption(o => o.setName("buyer_kyc").setDescription("Buyer KYC fee (USDT)").setRequired(false))
    .addNumberOption(o => o.setName("seller_kyc").setDescription("Seller KYC fee (USDT)").setRequired(false))
    .toJSON()
];

const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    console.log("Registering slash commands...");
    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
    console.log("Slash commands registered.");
  } catch (err) {
    console.error(err);
  }
})();

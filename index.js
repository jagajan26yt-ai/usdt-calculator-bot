
const { Client, GatewayIntentBits, SlashCommandBuilder, REST, Routes } = require("discord.js");

const TOKEN = process.env.BOT_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once("ready", () => {
  console.log("USDT Calculator Bot is online");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "calc") {
    const sellerUSDT = interaction.options.getNumber("seller_usdt");
    const sellerRate = interaction.options.getNumber("seller_rate");
    const buyerRate = interaction.options.getNumber("buyer_rate");
    const buyerKYC = interaction.options.getNumber("buyer_kyc") || 0;
    const sellerKYC = interaction.options.getNumber("seller_kyc") || 0;

    const buyerUSDT = (sellerUSDT * sellerRate) / buyerRate;
    const profitUSDT = sellerUSDT - buyerUSDT;
    const netProfit = profitUSDT + buyerKYC + sellerKYC;

    await interaction.reply({
      content:
`🧮 USDT DEAL CALCULATION
Seller USDT: ${sellerUSDT}
Buyer USDT: ${buyerUSDT.toFixed(4)}
USDT Profit: ${profitUSDT.toFixed(4)}
Net Profit (with KYC): ${netProfit.toFixed(4)}`,
      ephemeral: false
    });
  }
});

client.login(TOKEN);

require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events,
} = require("discord.js");

// ===== CONFIG (FROM RAILWAY VARIABLES) =====
const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

// ===== SAFETY CHECK (PREVENT CRASH) =====
if (!TOKEN) throw new Error("❌ TOKEN is missing in Railway Variables");
if (!CLIENT_ID) throw new Error("❌ CLIENT_ID is missing in Railway Variables");
if (!GUILD_ID) throw new Error("❌ GUILD_ID is missing in Railway Variables");

// ===== CREATE CLIENT =====
const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// ===== COMMANDS =====
const commands = [
  new SlashCommandBuilder().setName("ping").setDescription("Check latency 🏓"),

  new SlashCommandBuilder()
    .setName("number")
    .setDescription("Random number")
    .addIntegerOption(opt =>
      opt.setName("max").setDescription("Max number").setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName("rate")
    .setDescription("Rate something")
    .addStringOption(opt =>
      opt.setName("text").setDescription("Thing to rate").setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName("8ball")
    .setDescription("Ask a question")
    .addStringOption(opt =>
      opt.setName("question").setDescription("Your question").setRequired(true)
    ),

  new SlashCommandBuilder().setName("dice").setDescription("Roll dice 🎲"),

  new SlashCommandBuilder().setName("joke").setDescription("Random joke 😂"),

  new SlashCommandBuilder().setName("yap").setDescription("Random yap 💀"),
].map(cmd => cmd.toJSON());

// ===== REGISTER COMMANDS =====
const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    console.log("🔄 Registering commands...");

    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );

    console.log("✅ Commands registered!");
  } catch (err) {
    console.error("❌ Command error:", err);
  }
})();

// ===== READY =====
client.once(Events.ClientReady, () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// ===== INTERACTIONS =====
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  // ping
  if (interaction.commandName === "ping") {
    return interaction.reply(`🏓 Pong! ${client.ws.ping}ms`);
  }

  // number
  if (interaction.commandName === "number") {
    const max = interaction.options.getInteger("max");
    return interaction.reply(`🔢 ${Math.floor(Math.random() * max) + 1}`);
  }

  // rate
  if (interaction.commandName === "rate") {
    const text = interaction.options.getString("text");
    const rating = Math.floor(Math.random() * 101);

    const embed = new EmbedBuilder()
      .setTitle("⭐ Rating")
      .addFields(
        { name: "Item", value: text },
        { name: "Score", value: `${rating}/100` }
      );

    return interaction.reply({ embeds: [embed] });
  }

  // 8ball
  if (interaction.commandName === "8ball") {
    const answers = ["Yes 👍", "No ❌", "Maybe 🤔", "Definitely 😎"];
    return interaction.reply(
      answers[Math.floor(Math.random() * answers.length)]
    );
  }

  // dice
  if (interaction.commandName === "dice") {
    return interaction.reply(`🎲 ${Math.floor(Math.random() * 6) + 1}`);
  }

  // joke
  if (interaction.commandName === "joke") {
    const jokes = ["Why? 😂", "Because JS said so 💀"];
    return interaction.reply(jokes[Math.floor(Math.random() * jokes.length)]);
  }

  // yap
  if (interaction.commandName === "yap") {
    const yaps = [
      "NotQuitax is the biggest drama maker 💀",
      "Certified yap machine 🗣️",
      "Bro won’t stop talking 😭",
    ];

    const text = yaps[Math.floor(Math.random() * yaps.length)];

    const embed = new EmbedBuilder()
      .setTitle("💀 Yap Machine")
      .setDescription(text);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("yap_again")
        .setLabel("Yap Again 🔁")
        .setStyle(ButtonStyle.Primary)
    );

    return interaction.reply({ embeds: [embed], components: [row] });
  }

  // button
  if (interaction.isButton()) {
    if (interaction.customId === "yap_again") {
      const yaps = [
        "NotQuitax is the biggest drama maker 💀",
        "Certified yap machine 🗣️",
        "Bro won’t stop talking 😭",
      ];

      const text = yaps[Math.floor(Math.random() * yaps.length)];

      const embed = new EmbedBuilder()
        .setTitle("💀 Yap Machine")
        .setDescription(text);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("yap_again")
          .setLabel("Yap Again 🔁")
          .setStyle(ButtonStyle.Primary)
      );

      return interaction.reply({ embeds: [embed], components: [row] });
    }
  }
});

// ===== LOGIN =====
client.login(TOKEN);

const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

// ===== CONFIG =====
require("dotenv").config();
client.login(process.env.TOKEN);
const CHANNEL_ID = "1500076862947332106";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ===== READY =====
client.once('ready', async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const commands = [
    { name: 'ping', description: 'Check latency 🏓' },
    {
      name: 'number',
      description: 'Pick a random number',
      options: [
        { name: 'max', type: 4, description: 'Max number', required: true }
      ]
    },
    {
      name: 'rate',
      description: 'Rate something',
      options: [
        { name: 'text', type: 3, description: 'What to rate', required: true }
      ]
    },
    {
      name: '8ball',
      description: 'Ask a question',
      options: [
        { name: 'question', type: 3, description: 'Your question', required: true }
      ]
    },
    { name: 'dice', description: 'Roll a dice 🎲' },
    { name: 'joke', description: 'Random joke 😂' },
    { name: 'yap', description: 'Random yap 💀' }
  ];

  const rest = new REST({ version: '10' }).setToken(TOKEN);

  await rest.put(
    Routes.applicationCommands(CLIENT_ID),
    { body: commands }
  );

  console.log("✅ Commands registered!");

  // ===== BOT STATUS =====
  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("🤖 Bot Status")
      .setDescription("✅ Bot Is Online And Running Fine!")
      .setColor(0x00ffcc)
      .setTimestamp();

    await channel.send({ embeds: [embed] });
  } catch {}
});

// ===== INTERACTIONS =====
client.on('interactionCreate', async interaction => {

  // ===== SLASH COMMANDS =====
  if (interaction.isChatInputCommand()) {

    // 🏓 PING
    if (interaction.commandName === 'ping') {
      return interaction.reply(`🏓 Pong! ${interaction.client.ws.ping}ms`);
    }

    // 🔢 NUMBER
    if (interaction.commandName === 'number') {
      const max = interaction.options.getInteger('max');
      const num = Math.floor(Math.random() * max) + 1;
      return interaction.reply(`🔢 Number: **${num}**`);
    }

    // ⭐ RATE
    if (interaction.commandName === 'rate') {
      const text = interaction.options.getString('text');
      const rating = Math.floor(Math.random() * 101);

      const embed = new EmbedBuilder()
        .setTitle("⭐ Rating")
        .addFields(
          { name: "📌 Item", value: text },
          { name: "📊 Score", value: `${rating}/100` }
        )
        .setColor(0xffcc00);

      return interaction.reply({ embeds: [embed] });
    }

    // 🎱 8BALL
    if (interaction.commandName === '8ball') {
      const question = interaction.options.getString('question');

      const answers = ["Yes 👍","No ❌","Maybe 🤔","Definitely 😎"];
      const answer = answers[Math.floor(Math.random()*answers.length)];

      const embed = new EmbedBuilder()
        .setTitle("🎱 Magic 8-Ball")
        .addFields(
          { name: "❓ Question", value: question },
          { name: "💬 Answer", value: answer }
        );

      return interaction.reply({ embeds: [embed] });
    }

    // 🎲 DICE
    if (interaction.commandName === 'dice') {
      return interaction.reply(`🎲 ${Math.floor(Math.random()*6)+1}`);
    }

    // 😂 JOKE
    if (interaction.commandName === 'joke') {
      const jokes = [
        "Why did the computer sleep? Too many tabs 😂",
        "Debugging is detective work 🎬"
      ];
      return interaction.reply(jokes[Math.floor(Math.random()*jokes.length)]);
    }

    // 💀 YAP
    if (interaction.commandName === 'yap') {

      const yaps = [
        "NotQuitax Is The Biggest Drama Maker Of All Time 💀",
        "NotQuitax Is The Biggest Yapper Of All Time 🗣️",
        "Bro is yapping non-stop 😭",
        "Certified professional yapper detected 🚨",
        "Yap level: MAXIMUM 📈"
      ];

      const random = yaps[Math.floor(Math.random() * yaps.length)];

      const embed = new EmbedBuilder()
        .setTitle("💀 Yap Machine")
        .setDescription(random)
        .setColor(0xff4444);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("yap_again")
          .setLabel("Yap Again 🔁")
          .setStyle(ButtonStyle.Danger)
      );

      return interaction.reply({ embeds: [embed], components: [row] });
    }
  }

  // ===== BUTTON HANDLER =====
  if (interaction.isButton()) {

    if (interaction.customId === "yap_again") {

      const yaps = [
        "NotQuitax Is The Biggest Drama Maker Of All Time 💀",
        "NotQuitax Is The Biggest Yapper Of All Time 🗣️",
        "Bro is yapping non-stop 😭",
        "Certified professional yapper detected 🚨",
        "Yap level: MAXIMUM 📈"
      ];

      const random = yaps[Math.floor(Math.random() * yaps.length)];

      const embed = new EmbedBuilder()
        .setTitle("💀 Yap Machine")
        .setDescription(random)
        .setColor(0xff4444);

      return interaction.reply({
        embeds: [embed],
        components: [
          new ActionRowBuilder().addComponents(
            new ButtonBuilder()
              .setCustomId("yap_again")
              .setLabel("Yap Again 🔁")
              .setStyle(ButtonStyle.Danger)
          )
        ]
      });
    }
  }
});

// ===== SHUTDOWN =====
process.on('SIGINT', async () => {
  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("🤖 Bot Status")
      .setDescription("⚠️ Bot Is Closing Down...")
      .setColor(0xff0000);

    await channel.send({ embeds: [embed] });
  } catch {}

  process.exit();
});

// ===== LOGIN =====
client.login(TOKEN);
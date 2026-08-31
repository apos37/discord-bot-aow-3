// Imports
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const welcome = require("../../welcome.js");

// Name
const commandName = 'welcome';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Welcome a new member`)
    .addUserOption(option =>
      option.setName('user')
        .setDescription(`Specify a user`)
        .setRequired(true))
    .addStringOption(option =>
      option.setName('faction')
        .setDescription('Which faction did they join?')
        .setRequired(true)
        .addChoices(
          { name: 'Confederation', value: 'C' },
          { name: 'Resistance', value: 'R' },
          { name: 'Both', value: 'B' },
        ))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    try {

      // Get the params
      const user = interaction.options.getUser('user');
      const faction = interaction.options.getString('faction');

      // Get the channel
      const channel = interaction.channel;

      // From
      const fromUser = interaction.member.displayName;
      
      // Send the welcome message
      if (faction == 'B') {
        welcome( user, 'R', channel, fromUser );
        welcome( user, 'C', channel, fromUser );
      } else {
        welcome( user, faction, channel, fromUser );
      }
      return await interaction.reply({ content: 'Informing a commander now.', ephemeral: true }).then(msg => setTimeout(() => msg.delete(), 3000));
    } catch (e) {
      return console.error(e);
    }
  }
};

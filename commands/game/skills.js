// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/skills.js");

// Name
const commandName = 'skills';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of AOW3 ${commandName}`)
    .addStringOption(option =>
      option.setName('rarity')
        .setDescription('Choose a rarity?')
        .setRequired(true)
        .addChoices(
          { name: 'All', value: 'All' },
          { name: 'Common', value: 'Common' },
          { name: 'Rare', value: 'Rare' },
          { name: 'Epic', value: 'Epic' },
        )),
  async execute(interaction) {
    try {
      // Get the keyword
      const rarity = interaction.options.getString('rarity');

      // Fetch the names only
      let arrayString = [];
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].rarity == rarity || 'All' == rarity) {
          var inclRarity = '';
          if ('All' == rarity) {
            inclRarity = ' (' + arrayData[_j].rarity.slice(0, 1) + ')';
          }
          arrayString.push(titleCase(arrayData[_j].name) + inclRarity);
        }
      }

      // Color
      var color;
      if (rarity == 'Common') {
        color = 0x033e61;
      } else if (rarity == 'Rare') {
        color = 0x033e61;
      } else if (rarity == 'Epic') {
        color = 0x033e61;
      } else {
        color = 0x033e61;
      }

      // Add explanation
      var inclRarityExp = '';
      if ('All' == rarity) {
        inclRarityExp = '\n\n**C** = Common\n**R** = Rare\n**E** = Epic**\n**'
      }

      // The embed
      const embed = {
        color: color,
        title: `*AOW3 ${rarity} ${titleCase(commandName)}*`,
        description: arrayString.join('\n') + inclRarityExp,
        footer: MESSAGE_FOOTER,
      };

      // Reply with what we looked up
      return await interaction.reply({ embeds: [embed] });
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch ${commandName}!`);
      return console.error(e);
    }
  }
};
// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase, ascendingOrder } = require("../../utility.js");
const arrayData = require("../../data/boosts.js");

// Name
const commandName = 'boosts';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of AOW3 ${commandName}`),
  async execute(interaction) {
    try {
      // Fetch the names only
      let arrayString = [];
      for (let _j = 0; _j < arrayData.length; _j++) {
        arrayString.push(titleCase(arrayData[_j].name));
      }

      // Sort
      const sortedArray = ascendingOrder(arrayString);

      // The embed
      const embed = {
        color: 0x5a794d,
        title: `*AOW3 ${titleCase(commandName)}*`,
        description: arrayString.join('\n'),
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
// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/buildings.js");

// Name
const commandName = 'buildings';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of AOW3 ${commandName}`)
    .addStringOption(option =>
      option.setName('faction')
        .setDescription('Which faction?')
        .setRequired(true)
        .addChoices(
          { name: 'Confederation', value: 'C' },
          { name: 'Resistance', value: 'R' },
        )),
  async execute(interaction) {
    try {
      // Get the keyword
      const faction = interaction.options.getString('faction');

      // Fetch the names only
      let arrayString = [];
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].faction == faction) {
          arrayString.push(arrayData[_j].name);
        }
      }

      // Color
      var color;
      var factionName;
      if (faction == 'R') {
        color = 0xf86547;
        factionName = 'Resistance';
      } else {
        color = 0x58b1de;
        factionName = 'Confederation';
      }

      // The embed
      const embed = {
        color: color,
        title: `*AOW3 ${factionName} ${titleCase(commandName)}*`,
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
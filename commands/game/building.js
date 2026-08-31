// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/buildings.js");

// Name
const commandName = 'building';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Display an AOW3 ${commandName}`)
    .addStringOption(option =>
      option.setName('faction')
        .setDescription('Which faction?')
        .setRequired(true)
        .addChoices(
          { name: 'Confederation', value: 'C' },
          { name: 'Resistance', value: 'R' },
        ))
    .addStringOption(option =>
      option.setName('name')
        .setDescription(`Specify a ${commandName} name (full or partial)`)
        .setRequired(true)),
  async execute(interaction) {
    try {
      // Get the keyword
      const faction = interaction.options.getString('faction');
      const keyword = interaction.options.getString('name');

      // Set the vars
      var _i = 0;
      var title = '';
      var tagline = '';
      var desc = '';

      // Iter each item
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].faction == faction && arrayData[_j].name.toLowerCase().includes(keyword.toLowerCase())) {
          _i = _j;
          title = arrayData[_j].name;
          tagline = arrayData[_j].tagline;
          desc = arrayData[_j].desc;
          break;
        }
      }

      // Error not found
      if (title == '') {
        let arrayString = [];
        for (let _j = 0; _j < arrayData.length; _j++) {
          if (arrayData[_j].faction == faction) {
            arrayString.push(arrayData[_j].name);
          }
        }

        // Reply with names
        return await interaction.reply({
          content: ':x: `' + titleCase(commandName) + ' Not Found` use one of the following ' + commandName + ' names:\n\n' +
            arrayString.join('\n'), ephemeral: true
        });
      }

      // Color
      var color;
      if (faction == 'R') {
        color = 0xf86547;
      } else {
        color = 0x58b1de;
      }

      // The embed
      const embed = {
        color: color,
        title: `*${title}*`,
        description: `**\n**${tagline}**\n\n**${desc}`,
        image: {
          url: arrayData[_i].image,
        },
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

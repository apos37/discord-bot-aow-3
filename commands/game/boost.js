// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/boosts.js");

// Name
const commandName = 'boost';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Display an AOW3 ${commandName}`)
    .addStringOption(option =>
      option.setName('name')
        .setDescription(`Specify a ${commandName} name (full or partial)`)
        .setRequired(true)),
  async execute(interaction) {
    try {
      // Get the keyword
      const keyword = interaction.options.getString('name');

      // Set the vars
      var _i = 0;
      var title = '';
      var desc = '';
      var listItems = [];

      // Iter each item
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].name.toLowerCase().includes(keyword.toLowerCase())) {
          _i = _j;
          title = titleCase(arrayData[_j].name);
          desc = arrayData[_j].desc;
          listItems = arrayData[_j].bonuses;
          break;
        }
      }

      // Error not found
      if (title == '') {
        let arrayString = [];
        for (let _j = 0; _j < arrayData.length; _j++) {
          arrayString.push(titleCase(arrayData[_j].name));
        }

        // Reply with names
        return await interaction.reply({
          content: ':x: `' + titleCase(commandName) + ' Not Found` use one of the following ' + commandName + ' names:\n\n' +
            arrayString.join('\n'), ephemeral: true
        });
      }

      // List
      var listQty = listItems.length;
      var listString = '';
      for (let i = 0; i < listQty; i++) {
        listString += '\n- ' + listItems[i];
      }

      // The embed
      const embed = {
        color: 0x033e61,
        title: `*${titleCase(title)}*`,
        description: `**\n**${desc}\n\n**Bonuses:** ${listString}`,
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

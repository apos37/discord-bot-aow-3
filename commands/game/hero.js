// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/heroes.js");

// Name
const commandName = 'hero';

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
      var tagline = '';
      var desc = '';
      var a_ability = '';
      var p_ability = '';
      var faction = '';

      // Iter each item
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].name.toLowerCase().includes(keyword.toLowerCase())) {
          _i = _j;
          title = arrayData[_j].name;
          tagline = arrayData[_j].tagline;
          desc = arrayData[_j].desc;
          a_ability = arrayData[_j].a_ability;
        p_ability = arrayData[_j].p_ability;
        faction = arrayData[_j].faction;
          break;
        }
      }

      // Error not found
      if (title == '') {
        let arrayString = [];
        for (let _j = 0; _j < arrayData.length; _j++) {
          arrayString.push(arrayData[_j].name);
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

      // Image location
      var imageFileName = arrayData[_i].image;

      // The embed
      const embed = {
        color: color,
        title: `*${title}*`,
        description: `**\n**${tagline}\n\n_${desc}_\n\n**Active Ability:** ${a_ability}\n**Passive Ability:** ${p_ability}`,
        image: {
          url: `attachment://${imageFileName}`,
        },
        footer: MESSAGE_FOOTER,
      };

      // Reply with what we looked up
      return await interaction.reply({ 
        embeds: [embed],
        files: [
          { 
            attachment: `./images/heroes/${imageFileName}`, 
            name: imageFileName
          }
        ]
      });
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch ${commandName}!`);
      return console.error(e);
    }
  }
};

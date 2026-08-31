// Imports
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/maps.js");
const pagination = require("../../pagination.js");

// Name
const commandName = 'maps';

// List command
module.exports = {
  data: new SlashCommandBuilder()
    .setName(`${commandName}`)
    .setDescription(`Display a list of AOW3 ${commandName}`)
    .addStringOption(option =>
      option.setName('single_page')
        .setDescription('Do you want to list all maps on one page?')
        .setRequired(false)
        .addChoices(
          { name: 'Yes', value: 'true' },
          { name: 'No', value: 'false' },
        )),
  async execute(interaction) {
    try {
      // Fetch the names only
      const totalCount = arrayData.length;
      let arrayString = [];
      for (let _j = 0; _j < totalCount; _j++) {
        arrayString.push(arrayData[_j].name);
      }

      // Paging
      const single_page = interaction.options.getString('single_page');
      if ( single_page != 'true' ) {

        // Set the vars
        const pageSize = 20;
        const totalPages = Math.ceil( totalCount / pageSize );
        var offset = 0;

        // For each page, create an embed
        const embeds = [];
        for (var p = 0; p < totalPages; p++) {
          if ( p > 0 ) {
            offset = p * pageSize;
          }
          var section = arrayString.slice(offset, offset + pageSize);
          var inclTotal = '';
          if ( p == totalPages - 1 ) {
            inclTotal = `\n\n_There are ${arrayString.length} ${commandName}._ ** ** :scream:`
          }
          embeds.push(new EmbedBuilder().setTitle(`*AOW3 ${titleCase(commandName)}*`).setDescription(section.join('\n') + inclTotal));
        }

        // Paginate it
        return await pagination(interaction, embeds);

      // Not paginating
      } else {
        const embed = {
          color: 0x5a794d,
          title: `*AOW3 ${titleCase(commandName)}*`,
          description: `${arrayString.join('\n')}\n\n_There are ${arrayString.length} ${commandName}._ ** ** :scream:`,
          footer: MESSAGE_FOOTER,
        };
        return await interaction.reply({ embeds: [embed] });
      }
      
    } catch (e) {
      await interaction.reply(`:x: Failed to fetch ${commandName}!`);
      return console.error(e);
    }
  }
};
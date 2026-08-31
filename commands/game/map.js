// Imports
// const { ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder } = require('discord.js');
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_FOOTER, titleCase } = require("../../utility.js");
const arrayData = require("../../data/maps.js");

// Name
const commandName = 'map';

// Single command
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

      // Check if a keyword was given
      // REMOVED SELECT OPTION BECAUSE IT LIMITS TO A MAX OF 25 ITEMS; KEEPING IT HERE FOR REFERENCE
      // if ( !keyword ) {
      //   console.log('No keyword given.');

      //   // Store select options here
      //   var selectOptions = [];
      //   arrayData.forEach(function(map) {
      //     selectOptions.push({ label: map.name, value: map.name });
      //   });

      //   // Build the select menu
      //   const select = new StringSelectMenuBuilder()
    	// 		.setCustomId('selectMap')
    	// 		.setPlaceholder('Please select a map.')
    	// 		.setOptions(selectOptions);

      //   // Add a new action row
    	// 	const row = new ActionRowBuilder()
    	// 		.addComponents(select);

      //   // Reply with the select menu
    	// 	const response = await interaction.reply({
    	// 		content: 'Choose a map that you want to display.',
    	// 		components: [row],
    	// 	});

      //   // Only allow the user to see the menu
      //   const collectorFilter = i => i.user.id === interaction.user.id;
      //   try {

      //     // Get the confirmation
      //   	const confirmation = await response.awaitMessageComponent({ filter: collectorFilter, time: 60_000 });

      //     // Get the value
      //     keyword = confirmation.values[0];

      //     // Reply
      //     await interaction.editReply( { content: '_Searching our map database..._', components: [] });
          
      //   } catch (e) {
      //   	return await interaction.editReply({ content: 'Confirmation not received within 1 minute, cancelling', components: [] });
      //   }
      // }

      // Set the vars
      var _i = 0;
      var title = '';
      var desc = '';

      // For each map
      for (let _j = 0; _j < arrayData.length; _j++) {
        if (arrayData[_j].name.toLowerCase().includes(keyword.toLowerCase())) {
          _i = _j;
          title = arrayData[_j].name;
          desc = arrayData[_j].desc;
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

      // Image location
      var imageFileName = arrayData[_i].image;

      // The embed
      const embed = {
        color: 0x5a794d,
        title: `*${title}*`,
        description: `**\n**${desc}**\n**`,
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
            attachment: `./images/maps/${imageFileName}`, 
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
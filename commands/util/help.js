// Imports
const { SlashCommandBuilder } = require('@discordjs/builders');
const { MESSAGE_COLOR, MESSAGE_ERROR, MESSAGE_SUPPORT } = require("../../utility.js");
const fs = require('node:fs');
const path = require('node:path');

// Name
const commandName = 'help';

// Export as a module for other files to require()
module.exports = {
  data: new SlashCommandBuilder()
    .setName(commandName)
    .setDescription(`Learn how to use AOW3 Bot`),  
  async execute(interaction) {
    try {
      
      // Find all commands
      const commands = [];
      // Grab all the command folders from the commands
      const foldersPath = path.join(__dirname, '../../commands');
      const commandFolders = fs.readdirSync(foldersPath);

      for (const folder of commandFolders) {
        if ( folder == 'context' ) {
          continue;
        }
        // Grab all the command files
        const commandsPath = path.join(foldersPath, folder);
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
        // Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
        for (const file of commandFiles) {
          if (!(command.data instanceof SlashCommandBuilder)) {
            console.error(`The command in ${filePath} does not have valid data.`);
            continue; // Skip to the next command
          }
          const filePath = path.join(commandsPath, file);
          const command = require(filePath);
          if ('data' in command && 'execute' in command) {
            const commandData = command.data.toJSON();
            if (commandData.name != 'help') {
              commands.push(`\`/${commandData.name}\` - ${commandData.description}`);
            }
          } else {
            console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
          }
        }
      }

      // The embed
      const embed = {
        color: MESSAGE_COLOR,
        title: `**AOW3 Bot Help**`,
        description: `** **\n${commands.join('\n\n')}${MESSAGE_SUPPORT}`,
      };

      // Reply with what we looked up
      return await interaction.reply({ embeds: [embed], ephemeral: true });
    } catch (e) {
      await interaction.reply( MESSAGE_ERROR );
      return console.error(e);
    }
  }
};

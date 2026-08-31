// Imports
require( 'dotenv' ).config();
const { Events, PermissionsBitField } = require('discord.js');
const { talkToAI } = require("../data/ai-api.js");
const { pingResponses, pingResponsesToQuestions } = require('../data/ping-responses.js');

// Fire when bot is live
module.exports = {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		// console.log(`Listening for New Pings...`);

		// Listen for messages
		client.on( Events.MessageCreate, async ( message ) => {

			// Disable for me
			// if ( message.author.id === process.env.ARISTOCLES_USER_ID ) {
			// 	return;
			// }

			// Get any mentions
			const mentions = message.mentions;
			if ( !mentions ) {
				return;
			}

			// Get the mentioned users
			const usersList = Array.from( mentions.users );

			// Iter the users
			usersList.forEach( async function ( user ) {

				// Check if they mentioned the bot
				const userID = user[0];

				// Only respond if we're pinging the bot
				if ( userID == process.env.CLIENT_ID && message.channel.id !== process.env.BOT_DMS_CHANNEL_ID ) {

					// Check if the bot has permission to post in this channel
					var permission = message.guild.members.me.permissionsIn( message.channel ).has( [ PermissionsBitField.Flags.SendMessages ] );
					if ( permission ) {

						// Use AI if in resource server or British SAS
						if (message.guild.id == process.env.GUILD_ID || message.guild.id == process.env.BRITISH_SAS_SERVER_ID) {

							// Tell the channel the bot is typing
							await message.channel.sendTyping();

							// Talk to AI
							talkToAI( message.content, async function( result ) {
								if ( !result ) {
									// return console.log( 'Could not talk to AI.' );
									return await message.reply( 'Sorry, I got pulled away for a bit. Please try again later.' );
								}
								return await message.reply( result );
							} );

						// Other servers
						} else {
							
							// Is it a question?
							if ( message.content.substring( message.content.length - 1 ) == '?' ) {
								return message.reply( pingResponsesToQuestions[ Math.floor( Math.random() * pingResponsesToQuestions.length ) ] );
							} else {
								return message.reply( pingResponses[ Math.floor( Math.random() * pingResponses.length ) ] );
							}
						}
					}
				}
			} );
			return;
		});
	},
};
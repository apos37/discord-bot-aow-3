// Imports
const { hyperlink, userMention } = require('discord.js');
const mysql = require('mysql');
const fetch = require('node-fetch');
const { MESSAGE_COLOR } = require('./utility.js');
const resourceServerID = process.env.GUILD_ID;

/** 
 * The function used in log() below to tell Aristocles that a slash command was used
 */
async function tell(interaction, commandsTotal, userTotal) {
  // Skip if in a forum thread
  if ( !interaction.channel ) {
    // console.log( 'Skipping tell() as no channel exists.' );
    return;
  }
  
  // Guild name
  var guildName = `\`${interaction.member.guild.name}\``;
  const guildID = interaction.member.guild.id;
  if (guildID == resourceServerID) {
    var inviteUrl = '';
    await interaction.member.guild.invites.fetch()
    .then(invites => {
      if (invites && invites.size) {
        // console.log(invites);
        const pluckedInvites = invites.map((i) => ({
          maxAge: i.maxAge,
          url: `https://discord.gg/${i.code}`,
        }));
        for (let i = 0; i < pluckedInvites.length; i++) {
          if (!pluckedInvites[i].maxAge) {
            inviteUrl = pluckedInvites[i].url;
            // console.log(inviteUrl);
            continue;
          }
        };
      }
    })
    .catch(console.error);

    // Did we find an invite url
    if (inviteUrl != '') {
      guildName = hyperlink(interaction.member.guild.name, inviteUrl);
    }
  }

  // The user's nickname
  var nick = '';
  if ( interaction.member.nickname ) {
    nick = `\nNickname: \`${interaction.member.nickname}\``;
  }

  // Items to include
  const items = [
    `**User**\n${userMention(interaction.user.id)}\nID: \`${interaction.user.id}\`${nick}\nCommands Used: \`${userTotal}\``,
    `**Channel**\nName: \`${interaction.channel.name ?? ''}\`\nID: \`${interaction.channelId}\``,
    `**Guild**\nName: ${guildName}\nID: \`${interaction.guildId}\`\nMembers: \`${interaction.member.guild.memberCount}\`\nOwner: ${userMention(interaction.member.guild.ownerId)}`,
    `**Total Commands Used**: \`${commandsTotal}\``,
  ];

  // Params
  var params = {
    embeds: [
      {
        "title": "AOW3 Slash Command Used",
        "description": "`/" + interaction.commandName + "`",
        "description": `\`/${interaction.commandName}\`\n\n${items.join('\n\n')}`,
        "color": MESSAGE_COLOR,
        "thumbnail": {
          "url": interaction.user.displayAvatarURL(),
        }
      }
    ]
  };

  // Webhook URL:
  const url = process.env.ACTIVITY_WEBHOOK;

  // Send the webhook
  try {
    fetch(url, {
      method: "POST",
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(params)
    }).then(res => {
      // console.log(res);
      return res;
    })
  } catch (e) {
    console.log(e);
  }

  // All done.
  return;
}

/** 
 * Save to Database, and tell Aristocles
 */
async function log(interaction) {
  // Are we logging my commands?  
  // console.log('Logging interaction...');

  // Get the data we want
  var date = new Date();
  const data = [
    date,
    interaction.guildId,
    interaction.channelId,
    interaction.user.id,
    interaction.commandName,
  ];

  // Create the connection
  var connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  // Connect to the database
  connection.connect(async function(err) {
    if (err) {
      console.error('error connecting: ' + err.stack);
      return;
    }

    // Log connected
    // console.log('Connected as id ' + connection.threadId);

    let insertQuery = `INSERT INTO aow_activity(date, guild_id, channel_id, user_id, command) VALUES (?, ?, ?, ?, ?);`;

    // Insert row
    connection.query(insertQuery, data, async function(insertError, rows) {
      // connection.query(insertQuery + '; ' + selectQuery, [data, count], function(error, results, fields) {
      if (insertError) throw insertError;

      // Row #
      var totalRows = rows.insertId;

      // Start a new query to count usage
      let selectQuery = `SELECT COUNT(user_id) AS userCount FROM aow_activity WHERE user_id = ${interaction.user.id}`;

      // Count usage from user
      connection.query(selectQuery, [], async function(selectError, results) {
        if (selectError) throw selectError;

        // The results
        results = JSON.parse(JSON.stringify(results));

        // Get used count
        const totalUsage = results[0].userCount;

        // Tell Aristocles
        await tell(interaction, totalRows, totalUsage);

        // End the connection
        connection.end();
      });
    });
  });

  // We're all done logging and telling.
  return;
}

module.exports = log;
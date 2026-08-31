// Imports
const { hyperlink } = require('discord.js');


////////////// MESSAGES //////////////
////////////// MESSAGES //////////////
////////////// MESSAGES //////////////

// Resource server
const RESOURCE_SERVER_LINK = 'https://discord.gg/ex5DSmHmb6';

// Embed footer
const MESSAGE_FOOTER = {
  text: `AOW3 Resource Server: \n${RESOURCE_SERVER_LINK}`,
  iconUrl: 'https://i.imgur.com/GoWuZuV.png',
};

// Embed color
const MESSAGE_COLOR = 0xC6942A;

// Error message
const MESSAGE_ERROR = {
  content: `:x: Oops! Something went wrong. Please contact Aristocles on the AOW3 Resources server so he can fix the issue.`,
  ephemeral: true
};

// Support message
const MESSAGE_SUPPORT = `\n\n\n**Support Server:**\nJoin the ${hyperlink( 'AOW3 Resources Discord Server', RESOURCE_SERVER_LINK ) } and speak to Aristocles for any help, updates, feature requests, or if you have any questions.\n\n_Developed by Aristocles for Art Of War 3: Global Conflict._`;


////////////// FUNCTIONS //////////////
////////////// FUNCTIONS //////////////
////////////// FUNCTIONS //////////////

// Convert string to title case
function titleCase(str) {
  const arr = str.split(" ");
  for (var i = 0; i < arr.length; i++) {
    arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
  }
  const str2 = arr.join(" ");
  return str2;
}

function ascendingOrder(arr) {
  return arr.sort(function(a, b) {
    return a - b;
  });
}

// Exports
module.exports = {
  RESOURCE_SERVER_LINK,
  MESSAGE_FOOTER,
  MESSAGE_COLOR,
  MESSAGE_ERROR,
  MESSAGE_SUPPORT,
  titleCase,
  ascendingOrder
};
// Imports
const axios = require('axios');
const fs = require('node:fs');
const path = require('node:path');

// Ask the AI
async function talkToAI( message, callback ) {
    // Remove the mention
    message = message.replace(`<@${process.env.CLIENT_ID}> `, '');
    
    // Let's get the dataset text file we made
    const basisFilePath = path.join(__dirname, 'ai-dataset.txt');
    const basisContents = fs.readFileSync(basisFilePath, 'utf8').replace(/\r?\n|\r/g, '');
    
    // Append relevant content to message
    const msg = `"${message}" (${basisContents})`;
    // console.log( msg );

    // Timeout
    const timeout = 15000;
    
    // Input AI Interaction API
    // https://rapidapi.com/vincetecson27/api/ai-interaction-api (POSSIBLY DELETED??)
    var input = {
        method: 'GET',
        url: 'https://ai-interaction-api.p.rapidapi.com/call_assistant',
        params: {
            query: msg
        },
        headers: {
            'X-RapidAPI-Key': process.env.RAPID_API_KEY,
            'X-RapidAPI-Host': 'ai-interaction-api.p.rapidapi.com'
        },
        timeout: timeout
    }

    // Try catch
    try {
        const output = await axios.request(input);
        callback( output.data.response );

    } catch (error) {
        const errorMessage = error.message;
        const errorCode = error.code;
        console.error("Error in talkToAI using AI Interaction API:", errorMessage);
        if (errorCode) {
            console.error("Error Code:", errorCode);
        }
        // console.log( error );
        console.error("Now trying nishantapps55's API...");

        // Input via BARD
        // https://www.youtube.com/watch?v=vW-mzHO8fJs
        // https://rapidapi.com/nishantapps55/api/google-bard1
        // https://aistudio.google.com/app/u/1/apikey
        var input = {
            method: 'GET',
            url: 'https://google-bard1.p.rapidapi.com/v3/chat/gemini-1.0-pro',
            headers: {
                'api-key': process.env.GOOGLE_API,
                message: msg,
                'harm-category-harassment': 'BLOCK_MEDIUM_AND_ABOVE',
                'harm-category-hate-speech': 'BLOCK_MEDIUM_AND_ABOVE',
                'harm-category-sexually-explicit': 'BLOCK_MEDIUM_AND_ABOVE',
                'harm-category-dangerous-content': 'BLOCK_MEDIUM_AND_ABOVE',
                userid: process.env.RAPID_API_USERID,
                history: 'true',
                encoded: 'false',
                'X-RapidAPI-Key': process.env.RAPID_API_KEY,
                'X-RapidAPI-Host': 'google-bard1.p.rapidapi.com'
            },
            timeout: timeout
        }

        // Try catch
        try {
            const output = await axios.request(input);
            console.error("Success");
            callback( output.data.response );

        } catch (error) {
            const errorMessage = error.message;
            const errorCode = error.code;
            console.error("Error in talkToAI using AI Interaction API:", errorMessage);
            if (errorCode) {
                console.error("Error Code:", errorCode);
            }
            // console.log( error );
            callback( false );
        }
    }
}

// Exports
module.exports = {
  talkToAI
};
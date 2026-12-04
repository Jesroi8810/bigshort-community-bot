require('dotenv').config();

const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [

    new SlashCommandBuilder()
        .setName('subscribe')
        .setDescription('Subscribe to trader alerts.')
        .addStringOption(option =>
            option
                .setName('trader')
                .setDescription('Choose a trader')
                .setRequired(true)
                .addChoices(
                    { name: 'Tae', value: '399874521118801951' },
                    { name: 'Ilya', value: '195011046661029888' },
                    
                )
        ),

    new SlashCommandBuilder()
        .setName('unsubscribe')
        .setDescription('Unsubscribe from trader alerts.')
        .addStringOption(option =>
            option
                .setName('trader')
                .setDescription('Choose a trader')
                .setRequired(true)
                .addChoices(
                    { name: 'Tae', value: '399874521118801951' },
                    { name: 'Ilya', value: '195011046661029888' },
                    
                )
        ),

    new SlashCommandBuilder()
        .setName('mysubscriptions')
        .setDescription('View your subscriptions.')

].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

(async () => {

    try {

        console.log('Registering slash commands...');

        await rest.put(
            Routes.applicationCommands('1566847598067712160'),
            { body: commands }
        );

        console.log('✅ Slash commands registered.');

    } catch (error) {

        console.error(error);

    }

})();
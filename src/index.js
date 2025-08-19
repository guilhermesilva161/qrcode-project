import prompt from 'prompt'
import chalk from 'chalk';
import promptSchemaMain from './prompts/prompt-main.js';
import createQRCode from './services/qrcode/create.js';
import createPassWord from './services/password/create.js';



async function main (){
    prompt.get(promptSchemaMain, async (err, choose) => {
        
        if(err) console.log (err);

        if(choose.select == 1) await createQRCode();
        if(choose.select == 2) await createPassWord();
    });
    prompt.start();
}

main();
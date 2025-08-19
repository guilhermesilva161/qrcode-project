import handle from "./handler.js";
import chalk from "chalk";

async function createPassWord() {
    console.log(chalk.green("password created: "));
    const password = await handle ();
    console.log(password);
}

export default createPassWord;
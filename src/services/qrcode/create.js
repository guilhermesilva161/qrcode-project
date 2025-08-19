import prompt from "prompt";
import promptSchemaQRCode from "../../prompts/prompt-qrcode.js";
import handle from "./handler.js";

async function createQRCode() {
    prompt.get(promptSchemaQRCode,handle);

    prompt.start();
}

export default createQRCode;

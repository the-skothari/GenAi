import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({});

//--> initial version we have to give qsn manually than also maintain the history manually.
/*
async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: `You are placement and answer on dsa related question other wise no answer Always ans in atmost 3 lines.`,
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            text: "ans in one line what is array",
          },
        ],
      },
    ],
  });
  console.log(response.text);
}

await main();
*/

//MULTI-TURN CONVERSTAIONS
//-->it will maintian history but u have to manually type the qsn.
async function main() {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history: [],
    config: {
      systemInstruction: `You are placement teacher and answer on dsa related question other wise no answer Always ans in atmost 3 lines.`,
    },
  });

  //--> it will maintian history but u have to manually type the qsn.
  // const response1 = await chat.sendMessage({
  //   message: "what is array in 10 words",
  // });
  // console.log("Chat response 1:", response1.text);

  //--> if u want that u will  ask qsn via console then install realdins sync and import it then use this code.
  while (true) {
    const qsn = readlineSync.question("Ask me question: ");
    if (qsn == "exit") break;
    const response = await chat.sendMessage({
      message: qsn,
    });

    console.log("Response: ", response.text);
  }
}

await main();

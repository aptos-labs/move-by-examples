require("dotenv").config();

const cli = require("@aptos-labs/ts-sdk/cli");

async function test() {
  const move = new cli.Move();

  await move.test({
    packageDirectoryPath: "move",
    namedAddresses: {},
  });
}
test();

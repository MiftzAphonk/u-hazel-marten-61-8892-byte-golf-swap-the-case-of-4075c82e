import fs from "fs";
const name = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + name.replace(".in", ".out"), fs.readFileSync("/input/" + name).map(b => 96 < (b | 32) && (b | 32) < 123 ? b ^ 32 : b));

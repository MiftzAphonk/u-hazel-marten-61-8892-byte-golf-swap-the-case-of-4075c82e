import fs from "fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync(`/input/${name}`, "latin1");
fs.writeFileSync(`/output/${name.replace(".in", ".out")}`, text.replace(/[a-zA-Z]/g, c => c < "a" ? c.toLowerCase() : c.toUpperCase()), "latin1");

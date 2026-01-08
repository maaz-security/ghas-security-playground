const express = require("express");
const app = express();

app.get("/eval", (req, res) => {
  // Code injection
  const userCode = req.query.code;
  eval(userCode);
  res.send("Executed");
});

app.get("/cmd", (req, res) => {
  // Command injection
  const cmd = req.query.cmd;
  require("child_process").exec(cmd);
  res.send("Done");
});

app.listen(3000);

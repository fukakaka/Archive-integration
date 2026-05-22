const express = require("express");
const request = require("./request");

const ipAddress = "127.0.0.1";
const port = "6003";
const app = express();

app.all("*", function (request, response, next) {
  response.header("Access-Control-Allow-Origin", "*");
  next();
});

const apis = require("./api");

request(app, apis);

app.listen(port, ipAddress, () =>
  console.log(`app listening on ${ipAddress}:${port}`)
);

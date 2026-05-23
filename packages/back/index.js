const express = require('express');
const https = require('https');
// var fs = require('fs');

const apis = require('../config/apis');
const {
  back: { host, port },
} = require('../config');

const app = express();

app.all('*', function (request, response, next) {
  response.header('Access-Control-Allow-Origin', '*');
  next();
});

for (let webSite in apis) {
  for (let key in apis[webSite]) {
    const [method, urlAlias] = apis[webSite][key].split(' ');
    app.get(urlAlias, (request, response) => {
      https.get(handleRequest(request), (res) => handResponse(res, response));
    });
  }
}

function handleRequest(request) {
  const { realURL, ...rest } = request.query;
  let url = decodeURIComponent(realURL) + '?';
  for (const key in rest) {
    url += `${key}=${rest[key]}&`;
  }
  return url.slice(0, -1);
}
function handResponse(res, response) {
  var data = '';
  res.on('data', (val) => {
    data += val;
  });
  res.on('end', () => {
    response.send(data);
  });
}

app.listen(port, host, () => {
  console.log(`app listening on ${host}:${port}`);
});


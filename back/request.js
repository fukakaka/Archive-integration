const https = require("https");

module.exports = function request(app, apis) {
  for (let key in apis) {
    console.log(apis);
    for (let url of apis[key]) {
      app.get(url, callBack);
    }
  }
};

function callBack(request, response) {
  https.get(transGetUrl(request.query), (res) => handleRes(res, response));
}

function transGetUrl(query) {
  const { url, ...rest } = query;
  let params = "";
  for (let key in rest) {
    params += `${key}=${rest[key]}&`;
  }
  return (url + "?" + params).slice(0, -1);
}

function handleRes(res, response) {
  var data = "";
  res.on("data", (val) => {
    data += val;
  });
  res.on("end", () => {
    // response.send(JSON.parse(data).data);
    response.send(data);
  });
}
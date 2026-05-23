import apis from '@@/config/apis';

import instance from './instance';

function createAxios(apis) {
  const result = {};
  Object.keys(apis).forEach((key) => {
    const [method, url] = apis[key].split(' ');
    if (method === 'get') {
      result[key] = (params) => instance({ url, params });
    } else {
      result[key] = (data) => instance({ method, url, data });
    }
  });
  return result;
}

let api = {};

Object.keys(apis).forEach((key) => {
  api['$' + key] = createAxios(apis[key]);
});

export default api;

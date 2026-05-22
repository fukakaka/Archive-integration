import instance from './instance';
import biliapis from './apis/bili';

function createApi(apis) {
  let obj = {};
  Object.keys(apis).forEach((key) => {
    const [method, url] = apis[key].split(' ');
    obj[key] = (params) => instance({ method, url, params });
  });
  return obj;
}

export const biliApi = createApi(biliapis);

import axios from 'axios';
import base from '@@/config';

const { host, port } = base.back;

const instance = axios.create({
  baseURL: `http://${host}:${port}`,
  timeout: 20 * 1000,
});

instance.interceptors.request.use(
  function (config) {
    // config.headers.cookies =
    //   "buvid3=7B515C1E-E562-370F-4DF6-BF3352B0AC5275824infoc; b_nut=1668093275; hit-new-style-dyn=0; _uuid=CA47B227-10B9E-53DA-E7EE-43634BDED16D83256infoc; hit-dyn-v2=1; buvid4=48752AFE-DE8F-192C-1330-DFEBFA7035E383005-022111023-Ha8IPiO0KzwOnCqsHP0JLQ%3D%3D; buvid_fp_plain=undefined; SESSDATA=c0226954%2C1683645323%2Cc32f6%2Ab1; bili_jct=35618edda404e5089d0093bd82535093; DedeUserID=281346214; DedeUserID__ckMd5=7958686771b21f94; sid=5o0ztfi3; nostalgia_conf=-1; b_ut=5; LIVE_BUVID=AUTO3116681736812768; rpdid=|(J~kk|)Yml)0J'uYY)Y|RRll; CURRENT_BLACKGAP=0; i-wanna-go-feeds=-1; i-wanna-go-back=2; fingerprint=ffe2b8e4b49d3ac6b037295bf73994f8; CURRENT_FNVAL=4048; buvid_fp=ffe2b8e4b49d3ac6b037295bf73994f8; CURRENT_QUALITY=0; innersign=1; b_lsid=2210BA222_186E095A57C; bp_video_offset_281346214=772943201221738500; PVID=4";
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    const { data, status } = response;
    if (status === 200) {
      return data;
    }
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default instance;

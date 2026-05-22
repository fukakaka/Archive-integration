<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/logo.png" />
    <HelloWorld msg="Welcome to Your Vue.js App" />
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from '@/components/HelloWorld.vue';
import { biliApi } from '@/axios';

export default {
  name: 'HomeView',
  components: {
    HelloWorld,
  },
  created() {
    console.log(biliApi);
    biliApi.bilibiliGetUser({
      url: 'https://api.bilibili.com/x/space/arc/search',
      mid: '513305949',
      ps: 50, //size
      pn: 1,
      order: 'pubdate',
      jsonp: 'jsonp',
    });
  },
};
</script>

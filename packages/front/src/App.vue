<template>
  <div id="app">
    <AsideNavigator class="aside" />
    <router-view />
  </div>
</template>

<script>
import AsideNavigator from './views/AsideNavigator';

export default {
  name: 'HomeView',
  components: {
    AsideNavigator,
  },
};
</script>

<style lang="less">
@import url('@/styles/common.less');
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  height: 100%;

  display: flex;
}
body {
  margin: 0;
  height: 100vh;
}
nav {
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
.aside {
  position: fixed;
  left: 0;
  top: 0;
  width: 200px;
  height: 100%;
  box-sizing: border-box;
}
</style>

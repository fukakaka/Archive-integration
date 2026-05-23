<template>
  <aside>
    <div class="nav-icon">
      <i :class="[active ? 'active' : 'close', 'el-icon-arrow-left']" @click="active = !active"></i>
    </div>
    <router-link v-for="item in routes" :key="item.name" class="nav-item" :to="item.path">{{ item.desc || item.name }}</router-link>
  </aside>
</template>

<script>
import { routes } from '@/router';

export default {
  name: 'AsideNavigator',
  description: `
    侧边导航，
    默认悬浮于页面之上，展开，收起，固定
    拖拽拉宽，最小宽度，一定宽度展示详情，
  `,
  data() {
    return {
      routes,
      active: true,
    };
  },
  computed: {},
  created() {},
  methods: {},
};
</script>

<style lang="less" scoped>
aside {
  padding: 12px;
  box-shadow: 4px 0 4px 0 #ccc;
  position: relative;
  .nav-icon {
    position: absolute;
    top: 0;
    right: -40px;
    width: 50px;
    height: 100px;
    i {
      border-radius: 50%;
      border: 2px solid #ccc;
      transition: transform 1s;
    }
    .active {
      transform: rotate(0deg);
    }
    .close {
      transform: rotate(-180deg);
    }
  }
  .nav-item {
    display: block;
    line-height: 40px;
    height: 40px;
    border: 2px solid #ccc;
    border-radius: 4px;
    text-decoration: none;
    margin-bottom: 4px;
    max-width: 200px;
    color: @theme;
  }
}

</style>

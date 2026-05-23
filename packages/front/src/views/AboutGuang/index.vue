<template>
  <div class="page">
    <a href="#" class="link">
      <span data-content="hello guang"></span>
      hello guang
    </a>
  </div>
</template>

<script>
export default {
  name: 'AboutGuang',
  description: '',
  data() {
    return {};
  },
  computed: {},
  created() {},
  methods: {},
};
</script>

<style lang="less" scoped>
.page {
  width: 50vw;
  height: 50vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.link {
  position: relative;
  overflow: hidden;
  font-size: 32px;
  span {
    position: absolute;
    top: 0;
    left: 0;
    overflow: hidden;
    transform: translateX(-90%);
    transition: transform 0.3s;
    &::before {
      content: attr(data-content);
      color: #ff0;
      display: inline-block;
      // background: #ff0;
      text-decoration: underline;
      transform: translateX(90%);
      transition: transform 0.3s;
    }
  }
}
.link:hover {
  span {
    transform: translateX(0);
    &::before {
      transform: translateX(0);
    }
  }
}
</style>

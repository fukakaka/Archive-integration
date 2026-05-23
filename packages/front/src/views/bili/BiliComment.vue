<template>
  <div>
    <el-button @click="searchVideoComment">search</el-button>
  </div>
</template>

<script>
import comments from './comment';

export default {
  name: 'BiliComment',
  description: '获取B站评论',
  data() {
    return {
      params: {
        realURL: encodeURIComponent('https://api.bilibili.com/x/v2/reply/main'),
        csrf: '35618edda404e5089d0093bd82535093',
        mode: 3, // 3:最热评论 2：最新评论
        oid: 438391024, // aid 原av号
        plat: 1, //
        type: 1, // required

        next: 2, // 0 的时候额外传 seek_rpid ，没有值 ，不传也能查到 ； 1与0结果相同，，此后递增，
      },
      replies: [],
    };
  },
  computed: {},
  created() {},
  methods: {
    searchVideoComment(aid, next) {
      this.$biliApis.searchVideoComment({ ...this.params, oid: aid, next }).then((res) => {
        if (next === 1 && res.data.top_replies) {
          this.replies.unshift(res.data.top_replies);
        }
        if (res.data.replies.length) {
          this.replies.push(res.data.replies);
          this.searchVideoComment(aid, next + 1);
        } else {
          this.table;
        }
      });
      // 视频发布时间，评论时间，评论内容，评论人，被评论人
      // 外层created，ctime，content.message,,member
      // comments.forEach((i) => {});
      // for (let i = 0; i < comments.length; i++) {}
    },
  },
};
</script>

<style lang="less" scoped></style>

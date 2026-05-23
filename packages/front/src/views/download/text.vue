<template>
  <div>
    <el-button @click="download()">down</el-button>
  </div>
</template>

<script>
import { downloadTxt } from '@/utils/download.js';
import downloadInfo from './catalog.js';

const { catalog, realURL, regExp, replace } = downloadInfo;

export default {
  name: 'DownloadText',
  description: '下载网页端长文本，导出txt文件',
  data() {
    return {
      list: [],
    };
  },
  computed: {},
  created() {
    this.list = [...catalog];
  },
  methods: {
    async download(requestList = catalog) {
      console.count('当前下载次数');

      // 准备下载的章节
      const prepareDownload = catalog.filter((i) => requestList.some((val) => val.id === i.id));
      prepareDownload.forEach((i) => {
        console.log(`准备下载第${i.chapter}章，章节名称为${i.title}`);
      });

      // 预设访问失败列表
      let rejectList = [];

      const requestAxios = requestList.map((i) => this.$downloadApi.downloadTxt({ requestURL: encodeURIComponent(realURL(i.id)) }));
      await Promise.allSettled(requestAxios).then((response) => {
        response.forEach((i, index) => {
          const { id, chapter, title } = prepareDownload[index];
          if (i.status === 'fulfilled') {
            let value = i.value.match(regExp)[0];
            if (replace) {
              replace.forEach((item) => {
                const [str1, str2] = item;
                value = value.replaceAll(str1, str2);
              });
            }
            this.list.find((val) => val.id === id).txt = value;
            console.log(`下载第${chapter}章成功，章节名称${title}`);
          } else if (i.status === 'rejected') {
            rejectList.push(prepareDownload[index]);
            console.log(`下载第${chapter}章失败，章节名称${title},稍后下载`);
          }
          console.log('\n');
        });
      });

      if (rejectList.length) {
        this.download(rejectList);
      } else {
        console.log('所有数据下载完成，准备导出');
        downloadTxt(this.list.map((i) => `第${i.chapter}章 ${i.title}${i.txt}\n\n`).join(''));
      }
    },
  },
};
</script>

<style lang="less" scoped></style>

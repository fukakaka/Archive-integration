function download(uri, fileName) {
  let link = document.createElement('a');
  link.href = uri;
  link.download = fileName;
  link.click();
}

export const downLoadExcel = function (data, fileName) {
  //定义表头
  const head = [...new Set(data.flatMap((item) => Object.keys(item)))];
  console.log(head);
  let str = head.sort().join(',') + '\n';

  // data.forEach((item) => {
  //   const arr = head.filter((val) => !Object.prototype.hasOwnProperty.call(item, val));
  //   arr.forEach((key) => {
  //     item[key] = '';
  //   });
  // });
  data.forEach((item) => {
    head.filter((key) => !item[key] && item[key] !== 0).forEach((key) => (item[key] = ''));

    head.forEach((key) => {
      str += item[key] + ',';
    });
    str += '\n';
  });

  // data.forEach((item) => {
  //   head.forEach((val) => {
  //     str += item[val] + ',';
  //   });
  //   str += '\n';
  // });

  //encodeURIComponent解决中文乱码
  let uri = 'data:text/csv;charset=utf-8,\ufeff' + encodeURIComponent(str);
  let name = `${fileName || '表格'}.csv`;
  download(uri, name);
};

export const downloadTxt = function (data, fileName = '文档.txt') {
  download('data:text/plain;charset=utf-8,' + encodeURIComponent(data), fileName);
};
export const downLoadExcel_XML = function (data, fileName = '表格.xls') {
  const table = '<?xml version="1.0"?>' + '<?mso-application progid="Excel.Sheet"?>' + '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">{sheet}</Workbook>';
  const Sheet = '<Worksheet ss:Name="{sheetName}"><Table>{row}</Table></Worksheet>';
  const row = '<Row><Cell><Data ss:Type="String">{content}</Data></Cell></Row>';
};

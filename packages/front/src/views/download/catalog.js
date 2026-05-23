// bbb = [...document.getElementsByTagName('li')].map((i) => i.innerHTML).map((i,index)=> ({id: (i.match(/\d{7,}/) || [])[0], chapter: index +1,title:i.match(/(?<=(html\">)).*(?=<\/a>)/)[0]})).slice(0,-1)
export default {
  realURL: (id) => `https://m.xyushuwu.one/novel/20062/${id}.html`,
  regExp: new RegExp(/(?<=("font-size:18px;">))([\s\S]+?)(?=(<br\/><\/div>))/),
  replace: [
    ['&nbsp;&nbsp;&nbsp;&nbsp;', '\n\t'],
    ['<br/>', '\n'],
  ],
  catalog: [{ id: '', chapter: '', title: '' }],
};

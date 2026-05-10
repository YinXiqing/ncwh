// 每个页面的热点区域配置 (坐标和尺寸都是百分比，基于图片尺寸)
const screens = {
  登录: {
    image: "儿童你画我猜/你画我猜板块/登录.jpg",
    hotspots: [
      // 微信登录按钮 - 页面下部
      { x: 10, y: 80.5, w: 80.6, h: 7, target: "年龄选择" },
    ]
  },
  年龄选择: {
    image: "儿童你画我猜/你画我猜板块/年龄选择 .png",
    hotspots: [
      { x: 10, y: 34, w: 78, h: 16, target: "首页" },
    ]
  },
  首页: {
    image: "儿童你画我猜/你画我猜板块/首页.jpg",
    hotspots: [
      { x: 25, y: 39, w: 50, h: 9, target: "加入画室" },
      { x: 39, y: 90, w: 20, h: 9, target: "画廊" },
      { x: 73, y: 90, w: 20, h: 9, target: "家长验证" }
    ]
  },
  画廊: {
    image: "儿童你画我猜/画廊/画廊.jpg",
    scrollable: true,
    hotspots: [
      { x: 8, y: 11, w: 85, h: 81.3, target: "作品详情" },
      { x: 78, y: 92.4, w: 17, h: 2.6, target: "拍照界面" }
    ]
  },
  作品详情: {
    image: "儿童你画我猜/画廊/作品详情.jpg",
    scrollable: true,
    hotspots: [
    ]
  },
  家长验证: {
    image: "儿童你画我猜/家长中心/家长验证.jpg",
    hotspots: [
      { x: 6, y: 78.5, w: 88, h: 8, target: "家长中心" },
    ]
  },
  家长中心: {
    scrollable: true,
    image: "儿童你画我猜/家长中心/家长中心.jpg",
    hotspots: [
    ]
  },
  加入画室: {
    image: "儿童你画我猜/你画我猜板块/加入画室（点击开始游戏后.jpg",
    scrollable: true,
    hotspots: [
      { x: 34, y: 30, w: 32, h: 4, target: "创建画室" },
      { x: 32, y: 66.5, w: 36, h: 4, target: "加入画室页" },
    ]
  },
  创建画室: {
    image: "儿童你画我猜/你画我猜板块/创建画室.jpg",
    hotspots: [{ x: 10, y: 91, w: 80, h: 7, target: "选题" },
    { x: 5, y: 1, w: 6, h: 5, target: "加入画室" },
    { x: 7, y: 69, w: 85, h: 16, target: "分享" }
    ]
  },
  分享: {
    image: "儿童你画我猜/你画我猜板块/分享.jpg",
    hotspots: [
      { x: 5, y: 1, w: 6, h: 5, target: "创建画室" }
    ]
  },
  加入画室页: {
    image: "儿童你画我猜/你画我猜板块/加入画室.jpg",
    hotspots: [
      { x: 5, y: 1, w: 6, h: 5, target: "加入画室" },
      { x: 6, y: 91, w: 88, h: 7, target: "创建画室" }
    ]
  },
  选题:{
    image: "儿童你画我猜/你画我猜板块/选题.jpg",
    scrollable: true,
    hotspots: [
      { x: 6, y: 5.1, w: 42, h: 3.4, target: "拍照界面" },
      { x: 52, y: 5.1, w: 42, h: 3.4, target: "相册界面" },
      { x: 10, y: 11, w: 80, h: 87, target: "绘画.html" }
    ]
  },
  拍照界面:{
    image: "儿童你画我猜/你画我猜板块/拍照上传（拍摄.jpg",
    hotspots: [
      { x: 35, y: 84, w: 30, h: 13, target: "绘画.html" }
    ]
  },
  相册界面:{
    image: "儿童你画我猜/你画我猜板块/图库选择.jpg",
    hotspots: [
      { x: 82.5, y: 92.8, w: 15.5, h: 4, target: "绘画.html" }
    ]
  },
  结算页: {
    image: "儿童你画我猜/你画我猜板块/结算页.jpg",
    scrollable: true,
    hotspots: []
  }
};

// 首页逻辑
Page({
  data: {
    // 直接显示功能入口
  },

  onLoad: function() {
    // 无需登录检查
  },

  // 跳转到地图页
  navigateToMap: function() {
    wx.navigateTo({
      url: '/pages/map/map'
    });
  }
})
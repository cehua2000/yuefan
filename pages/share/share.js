// 分享页逻辑
Page({
  data: {
    selectedFood: null,
    selectedRestaurant: null,
    shareMessage: '',
    showPayment: false
  },

  onLoad: function() {
    // 获取全局数据
    const app = getApp();
    if (!app.globalData.selectedFood || !app.globalData.selectedRestaurant) {
      wx.navigateBack();
      return;
    }

    this.setData({
      selectedFood: app.globalData.selectedFood,
      selectedRestaurant: app.globalData.selectedRestaurant,
      shareMessage: `我发现了一家不错的${app.globalData.selectedFood.name}餐厅 - ${app.globalData.selectedRestaurant.name}，一起来吃吧！`
    });
  },

  // 输入分享信息
  inputShareMessage: function(e) {
    this.setData({
      shareMessage: e.detail.value
    });
  },

  // 分享给好友
  shareToFriend: function() {
    wx.showShareMenu({
      withShareTicket: true
    });

    wx.shareAppMessage({
      title: this.data.shareMessage,
      path: '/pages/index/index',
      imageUrl: this.data.selectedFood.image
    });
  },

  // 显示支付选项
  togglePayment: function() {
    this.setData({
      showPayment: !this.data.showPayment
    });
  },

  // 发起支付
  makePayment: function() {
    wx.showLoading({
      title: '支付处理中'
    });

    // 模拟支付流程
    setTimeout(() => {
      wx.hideLoading();
      wx.navigateTo({
        url: '/pages/payment/payment?status=success'
      });
    }, 2000);
  }
})
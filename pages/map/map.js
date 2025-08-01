// 地图页逻辑
Page({
  data: {
    latitude: 39.90469, // 默认北京位置
    longitude: 116.40717,
    markers: [],
    restaurants: [],
    selectedRestaurant: null
  },

  onLoad: function() {
    // 获取全局选择的菜式
    const selectedFood = getApp().globalData.selectedFood;
    if (!selectedFood) {
      wx.navigateBack();
      return;
    }

    // 设置页面标题
    wx.setNavigationBarTitle({
      title: `附近${selectedFood.name}餐厅`
    });

    // 获取用户位置
    this.getUserLocation();
  },

  // 获取用户位置
  getUserLocation: function() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          latitude: res.latitude,
          longitude: res.longitude
        });
        this.loadNearbyRestaurants();
      },
      fail: () => {
        wx.showToast({
          title: '获取位置失败',
          icon: 'none'
        });
        this.loadNearbyRestaurants(); // 即使失败也加载默认数据
      }
    });
  },

  // 加载附近餐厅数据
  loadNearbyRestaurants: function() {
    // 模拟数据 - 实际项目中应调用API获取真实数据
    const selectedFood = getApp().globalData.selectedFood;
    const mockRestaurants = [
      {
        id: 1,
        name: `${selectedFood.name}餐厅1`,
        address: '北京市朝阳区某某路1号',
        distance: '500米',
        rating: 4.5,
        averagePrice: 80,
        latitude: this.data.latitude + 0.001,
        longitude: this.data.longitude + 0.001
      },
      {
        id: 2,
        name: `${selectedFood.name}餐厅2`,
        address: '北京市朝阳区某某路2号',
        distance: '800米',
        rating: 4.2,
        averagePrice: 60,
        latitude: this.data.latitude - 0.001,
        longitude: this.data.longitude + 0.002
      }
    ];

    // 创建地图标记
    const markers = mockRestaurants.map(restaurant => ({
      id: restaurant.id,
      latitude: restaurant.latitude,
      longitude: restaurant.longitude,
      iconPath: '/images/marker.png',
      width: 30,
      height: 30
    }));

    this.setData({
      restaurants: mockRestaurants,
      markers: markers
    });
  },

  // 选择餐厅
  selectRestaurant: function(e) {
    const restaurantId = e.currentTarget.dataset.id;
    const selectedRestaurant = this.data.restaurants.find(r => r.id === restaurantId);
    
    this.setData({
      selectedRestaurant: selectedRestaurant
    });

    // 存储到全局数据
    getApp().globalData.selectedRestaurant = selectedRestaurant;
  },

  // 确认选择
  confirmSelection: function() {
    if (!this.data.selectedRestaurant) {
      wx.showToast({
        title: '请先选择餐厅',
        icon: 'none'
      });
      return;
    }

    wx.navigateTo({
      url: '/pages/share/share'
    });
  },

  // 导航到餐厅
  navigateToRestaurant: function() {
    if (!this.data.selectedRestaurant) return;

    wx.openLocation({
      latitude: this.data.selectedRestaurant.latitude,
      longitude: this.data.selectedRestaurant.longitude,
      name: this.data.selectedRestaurant.name,
      address: this.data.selectedRestaurant.address
    });
  }
})
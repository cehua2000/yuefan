// 全局应用状态
const appData = {
    selectedFood: null,
    selectedRestaurant: null,
    restaurants: [],
    userLocation: {
        latitude: 39.90469, // 默认北京位置
        longitude: 116.40717
    }
};

// 模拟餐厅数据
const mockRestaurants = {
    '川菜': [
        {
            id: 1,
            name: '蜀香园川菜馆',
            address: '北京市朝阳区建国路88号',
            distance: '500米',
            rating: 4.5,
            averagePrice: 80,
            latitude: 39.90569,
            longitude: 116.40817
        },
        {
            id: 2,
            name: '麻辣诱惑',
            address: '北京市朝阳区三里屯路19号',
            distance: '800米',
            rating: 4.2,
            averagePrice: 60,
            latitude: 39.90369,
            longitude: 116.40917
        }
    ],
    '粤菜': [
        {
            id: 3,
            name: '翠园茶餐厅',
            address: '北京市朝阳区国贸大厦B1层',
            distance: '600米',
            rating: 4.6,
            averagePrice: 120,
            latitude: 39.90669,
            longitude: 116.40617
        },
        {
            id: 4,
            name: '港丽餐厅',
            address: '北京市朝阳区CBD核心区',
            distance: '900米',
            rating: 4.3,
            averagePrice: 150,
            latitude: 39.90269,
            longitude: 116.41017
        }
    ],
    '日料': [
        {
            id: 5,
            name: '樱花日本料理',
            address: '北京市朝阳区工体北路甲2号',
            distance: '700米',
            rating: 4.4,
            averagePrice: 200,
            latitude: 39.90769,
            longitude: 116.40517
        },
        {
            id: 6,
            name: '寿司之神',
            address: '北京市朝阳区东三环中路39号',
            distance: '1.2公里',
            rating: 4.7,
            averagePrice: 300,
            latitude: 39.90169,
            longitude: 116.41217
        }
    ],
    '火锅': [
        {
            id: 7,
            name: '海底捞火锅',
            address: '北京市朝阳区朝阳门外大街6号',
            distance: '400米',
            rating: 4.8,
            averagePrice: 100,
            latitude: 39.90869,
            longitude: 116.40417
        },
        {
            id: 8,
            name: '小龙坎老火锅',
            address: '北京市朝阳区东大桥路9号',
            distance: '1公里',
            rating: 4.5,
            averagePrice: 90,
            latitude: 39.90069,
            longitude: 116.41317
        }
    ],
    '烧烤': [
        {
            id: 9,
            name: '很久以前烧烤',
            address: '北京市朝阳区工人体育场北路',
            distance: '650米',
            rating: 4.1,
            averagePrice: 70,
            latitude: 39.90969,
            longitude: 116.40317
        },
        {
            id: 10,
            name: '木屋烧烤',
            address: '北京市朝阳区三里屯西街',
            distance: '850米',
            rating: 4.0,
            averagePrice: 65,
            latitude: 39.89969,
            longitude: 116.41417
        }
    ],
    '西餐': [
        {
            id: 11,
            name: '必胜客',
            address: '北京市朝阳区建国门外大街1号',
            distance: '550米',
            rating: 4.2,
            averagePrice: 80,
            latitude: 39.91069,
            longitude: 116.40217
        },
        {
            id: 12,
            name: '牛排家',
            address: '北京市朝阳区东三环北路38号',
            distance: '1.1公里',
            rating: 4.4,
            averagePrice: 180,
            latitude: 39.89869,
            longitude: 116.41517
        }
    ]
};

// 页面切换函数
function showPage(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 选择菜式
function selectFood(foodType) {
    // 清除之前的选择
    document.querySelectorAll('.food-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // 选中当前菜式
    event.target.closest('.food-card').classList.add('selected');
    
    // 保存选择
    appData.selectedFood = {
        name: foodType,
        type: foodType
    };
    
    // 延迟跳转到地图页面
    setTimeout(() => {
        loadMapPage(foodType);
        showPage('mapPage');
    }, 300);
}

// 加载地图页面
function loadMapPage(foodType) {
    // 设置页面标题
    document.getElementById('mapTitle').textContent = `附近${foodType}餐厅`;
    
    // 获取对应的餐厅数据
    appData.restaurants = mockRestaurants[foodType] || [];
    
    // 渲染餐厅列表
    renderRestaurantList();
    
    // 隐藏操作按钮
    document.getElementById('actionButtons').style.display = 'none';
    appData.selectedRestaurant = null;
}

// 渲染餐厅列表
function renderRestaurantList() {
    const listContainer = document.getElementById('restaurantList');
    
    if (appData.restaurants.length === 0) {
        listContainer.innerHTML = '<div class="loading">加载餐厅信息中</div>';
        return;
    }
    
    const html = appData.restaurants.map(restaurant => `
        <div class="restaurant-item" onclick="selectRestaurant(${restaurant.id})">
            <div class="restaurant-name">${restaurant.name}</div>
            <div class="restaurant-info">
                <span class="rating">评分: ${restaurant.rating}</span>
                <span class="distance">${restaurant.distance}</span>
                <span class="price">人均: ¥${restaurant.averagePrice}</span>
            </div>
            <div class="restaurant-address">${restaurant.address}</div>
        </div>
    `).join('');
    
    listContainer.innerHTML = html;
}

// 选择餐厅
function selectRestaurant(restaurantId) {
    // 清除之前的选择
    document.querySelectorAll('.restaurant-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 选中当前餐厅
    event.target.closest('.restaurant-item').classList.add('selected');
    
    // 保存选择
    appData.selectedRestaurant = appData.restaurants.find(r => r.id === restaurantId);
    
    // 显示操作按钮
    document.getElementById('actionButtons').style.display = 'flex';
    
    // 更新分享页面信息
    updateSharePage();
}

// 导航到餐厅
function navigateToRestaurant() {
    if (!appData.selectedRestaurant) return;
    
    // 模拟打开地图导航
    const restaurant = appData.selectedRestaurant;
    const message = `正在为您导航到：${restaurant.name}\n地址：${restaurant.address}`;
    
    alert(message);
    
    // 在实际应用中，这里可以调用地图API
    // 例如：window.open(`https://maps.google.com/maps?q=${restaurant.latitude},${restaurant.longitude}`);
}

// 更新分享页面
function updateSharePage() {
    if (!appData.selectedRestaurant || !appData.selectedFood) return;
    
    const restaurant = appData.selectedRestaurant;
    const food = appData.selectedFood;
    
    // 更新餐厅信息卡片
    const infoCard = document.getElementById('selectedRestaurantInfo');
    infoCard.innerHTML = `
        <div class="restaurant-name">${restaurant.name}</div>
        <div class="restaurant-info">
            <span class="rating">评分: ${restaurant.rating}</span>
            <span class="distance">${restaurant.distance}</span>
            <span class="price">人均: ¥${restaurant.averagePrice}</span>
        </div>
        <div class="restaurant-address">${restaurant.address}</div>
    `;
    
    // 更新分享信息
    const shareInput = document.getElementById('shareMessageInput');
    shareInput.value = `我发现了一家不错的${food.name}餐厅 - ${restaurant.name}，一起来吃吧！地址：${restaurant.address}`;
}

// 分享给好友
function shareToFriend() {
    const shareMessage = document.getElementById('shareMessageInput').value;
    
    if (!shareMessage.trim()) {
        alert('请输入分享信息');
        return;
    }
    
    // 模拟分享功能
    if (navigator.share) {
        // 使用Web Share API（如果支持）
        navigator.share({
            title: '约饭VS - 餐厅推荐',
            text: shareMessage,
            url: window.location.href
        }).then(() => {
            console.log('分享成功');
        }).catch((error) => {
            console.log('分享失败:', error);
            fallbackShare(shareMessage);
        });
    } else {
        fallbackShare(shareMessage);
    }
}

// 备用分享方法
function fallbackShare(message) {
    // 复制到剪贴板
    if (navigator.clipboard) {
        navigator.clipboard.writeText(message).then(() => {
            alert('分享信息已复制到剪贴板，您可以粘贴到微信、QQ等应用中分享给好友！');
        }).catch(() => {
            showShareDialog(message);
        });
    } else {
        showShareDialog(message);
    }
}

// 显示分享对话框
function showShareDialog(message) {
    const result = prompt('请复制以下信息分享给好友：', message);
    if (result !== null) {
        alert('分享信息已准备好，请粘贴到您想要分享的地方！');
    }
}

// 切换支付选项
function togglePayment() {
    const paymentSection = document.getElementById('paymentSection');
    const isVisible = paymentSection.style.display !== 'none';
    paymentSection.style.display = isVisible ? 'none' : 'block';
}

// 发起支付
function makePayment() {
    if (!appData.selectedRestaurant) return;
    
    const restaurant = appData.selectedRestaurant;
    const amount = restaurant.averagePrice;
    
    // 模拟支付流程
    const confirmPayment = confirm(`确认为 ${restaurant.name} 支付 ¥${amount} 吗？`);
    
    if (confirmPayment) {
        // 显示支付处理中
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '支付处理中...';
        btn.disabled = true;
        
        // 模拟支付延迟
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            alert('支付成功！您的好友将收到邀请信息。');
            
            // 隐藏支付选项
            document.getElementById('paymentSection').style.display = 'none';
        }, 2000);
    }
}

// 获取用户位置（模拟）
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                appData.userLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                console.log('获取到用户位置:', appData.userLocation);
            },
            (error) => {
                console.log('获取位置失败:', error);
                // 使用默认位置
            }
        );
    }
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 绑定菜式选择事件
    document.querySelectorAll('.food-card').forEach(card => {
        card.addEventListener('click', function() {
            const foodType = this.dataset.food;
            selectFood(foodType);
        });
    });
    
    // 尝试获取用户位置
    getUserLocation();
    
    // 显示首页
    showPage('homePage');
    
    console.log('约饭VS应用已加载完成');
});
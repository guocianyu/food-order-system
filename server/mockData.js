// 模擬數據，用於演示
const mockData = {
  settings: {
    businessInfo: {
      name: '飯捲男子',
      address: '台北市信義區信義路五段7號',
      phone: '02-2345-6789'
    },
    operatingHours: '6:00am - 3:00pm',
    deliveryFee: 30,
    minimumOrder: 100,
    pickupTimeSlots: [
      {
        id: 'morning',
        label: '上午時段',
        startTime: '06:00',
        endTime: '10:00',
        description: '當天取餐',
        isAvailable: true
      }
    ]
  },
  menu: [
    // 韓式飯捲
    {
      _id: '1',
      name: '蔬菜多多',
      description: '豐富蔬菜，清爽健康',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['素'],
      createdAt: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString() // 16天前
    },
    {
      _id: '2',
      name: '油揚豆皮',
      description: '香脆豆皮，素食首選',
      price: 55,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['素'],
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() // 15天前
    },
    {
      _id: '3',
      name: '辣炒豬肉',
      description: '韓式辣炒豬肉，香辣過癮',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['推', '辣'],
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString() // 14天前
    },
    {
      _id: '4',
      name: '釜山辣魚板',
      description: '釜山特色辣魚板，Q彈有勁',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['辣'],
      createdAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString() // 13天前
    },
    {
      _id: '5',
      name: '醬油炸雞',
      description: '韓式醬油炸雞，外酥內嫩',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['可加哇沙比'],
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString() // 12天前
    },
    {
      _id: '6',
      name: '清爽鮪魚',
      description: '新鮮鮪魚，清爽不膩',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['可加哇沙比'],
      createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString() // 11天前
    },
    {
      _id: '7',
      name: '德式燻腸',
      description: '德式燻腸，香氣濃郁',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['小朋友超愛'],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() // 10天前
    },
    {
      _id: '8',
      name: '香濃起士',
      description: '濃郁起士，奶香十足',
      price: 45,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['小朋友超愛'],
      createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString() // 9天前
    },
    {
      _id: '9',
      name: '泡菜牛肉',
      description: '韓式泡菜配牛肉，經典組合',
      price: 60,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: [],
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString() // 8天前
    },
    {
      _id: '10',
      name: '期間限定',
      description: '期間限定口味，錯過可惜',
      price: 50,
      category: '韓式飯捲',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['期間限定'],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() // 7天前
    },
    // 點心
    {
      _id: '11',
      name: '韓式泡菜',
      description: '正宗韓式泡菜，酸辣開胃',
      price: 25,
      category: '點心',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: [],
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString() // 6天前
    },
    {
      _id: '12',
      name: '醋醃海帶芽',
      description: '清爽海帶芽，解膩首選',
      price: 25,
      category: '點心',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: [],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5天前
    },
    {
      _id: '13',
      name: '期間限定小菜',
      description: '期間限定小菜，每日不同',
      price: 25,
      category: '點心',
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: ['期間限定'],
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() // 4天前
    },
    // 韓式健康茶
    {
      _id: '14',
      name: '南瓜紅豆茶',
      description: '香甜南瓜紅豆茶，暖胃暖心',
      price: 40,
      category: '韓式健康茶',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: [],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3天前
    },
    {
      _id: '15',
      name: '玉米鬚茶',
      description: '清香玉米鬚茶，健康養生',
      price: 40,
      category: '韓式健康茶',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: [],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2天前
    },
    {
      _id: '16',
      name: '濟州柚子茶',
      description: '濟州島柚子茶，清香甘甜',
      price: 40,
      category: '韓式健康茶',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop',
      isAvailable: true,
      tags: []
    }
  ],
  orders: [
    // 今日訂單 - 06:00-06:30
    {
      _id: '1',
      customerName: '王小明',
      customerPhone: '0912-345-678',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 2 },
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '06:15',
      createdAt: new Date().toISOString(),
      notes: '不要辣'
    },
    {
      _id: '2',
      customerName: '李小華',
      customerPhone: '0987-654-321',
      items: [
        { menuId: '8', name: '香濃起士', price: 45, quantity: 3 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '06:20',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 06:30-07:00
    {
      _id: '3',
      customerName: '張大偉',
      customerPhone: '0933-111-222',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 2 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '06:45',
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      notes: '去辣'
    },
    {
      _id: '4',
      customerName: '陳小美',
      customerPhone: '0955-333-444',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 2 }
      ],
      total: 110,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '06:50',
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      notes: '不切'
    },
    // 今日訂單 - 07:00-07:30
    {
      _id: '5',
      customerName: '林志強',
      customerPhone: '0922-555-666',
      items: [
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 1 },
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 }
      ],
      total: 90,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '07:15',
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      notes: '加哇沙比'
    },
    {
      _id: '6',
      customerName: '黃淑芬',
      customerPhone: '0977-888-999',
      items: [
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 2 },
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 1 }
      ],
      total: 165,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '07:20',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 07:30-08:00
    {
      _id: '7',
      customerName: '劉建國',
      customerPhone: '0944-777-888',
      items: [
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 3 },
        { menuId: '8', name: '香濃起士', price: 45, quantity: 2 }
      ],
      total: 225,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '07:45',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    {
      _id: '8',
      customerName: '陳雅婷',
      customerPhone: '0933-444-555',
      items: [
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 2 },
        { menuId: '11', name: '韓式泡菜', price: 25, quantity: 1 }
      ],
      total: 115,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '07:50',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    // 今日訂單 - 08:00-08:30
    {
      _id: '9',
      customerName: '李志明',
      customerPhone: '0922-666-777',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 },
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 1 },
        { menuId: '14', name: '南瓜紅豆茶', price: 40, quantity: 1 }
      ],
      total: 130,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '08:10',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    {
      _id: '10',
      customerName: '王美玲',
      customerPhone: '0955-888-999',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 2 },
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 }
      ],
      total: 155,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '08:20',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 08:30-09:00
    {
      _id: '11',
      customerName: '張文華',
      customerPhone: '0933-111-333',
      items: [
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 },
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 2 }
      ],
      total: 150,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '08:45',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    {
      _id: '12',
      customerName: '林淑芬',
      customerPhone: '0922-222-444',
      items: [
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 2 },
        { menuId: '8', name: '香濃起士', price: 45, quantity: 1 },
        { menuId: '15', name: '玉米鬚茶', price: 40, quantity: 1 }
      ],
      total: 175,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '08:50',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 09:00-09:30
    {
      _id: '13',
      customerName: '黃建國',
      customerPhone: '0944-333-555',
      items: [
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 3 },
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 }
      ],
      total: 180,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '09:15',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    {
      _id: '14',
      customerName: '陳雅文',
      customerPhone: '0955-444-666',
      items: [
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 2 },
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '09:20',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    // 今日訂單 - 09:30-10:00
    {
      _id: '15',
      customerName: '李志豪',
      customerPhone: '0933-555-777',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 1 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 },
        { menuId: '16', name: '濟州柚子茶', price: 40, quantity: 1 }
      ],
      total: 155,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '09:45',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '16',
      customerName: '王美惠',
      customerPhone: '0922-666-888',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 2 },
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '09:50',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    // 今日訂單 - 10:00-10:30
    {
      _id: '17',
      customerName: '張文雄',
      customerPhone: '0944-777-999',
      items: [
        { menuId: '8', name: '香濃起士', price: 45, quantity: 3 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 2 }
      ],
      total: 225,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '10:15',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '18',
      customerName: '林淑娟',
      customerPhone: '0955-888-000',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 },
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 1 },
        { menuId: '12', name: '醋醃海帶芽', price: 25, quantity: 1 }
      ],
      total: 115,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '10:20',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    // 今日訂單 - 10:30-11:00
    {
      _id: '19',
      customerName: '黃建明',
      customerPhone: '0933-999-111',
      items: [
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 }
      ],
      total: 150,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '10:45',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    {
      _id: '20',
      customerName: '陳雅君',
      customerPhone: '0922-000-222',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 1 },
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 2 },
        { menuId: '14', name: '南瓜紅豆茶', price: 40, quantity: 1 }
      ],
      total: 175,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '10:50',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    // 今日訂單 - 11:00-11:30
    {
      _id: '21',
      customerName: '李志偉',
      customerPhone: '0944-111-333',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 2 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 1 }
      ],
      total: 155,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '11:15',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '22',
      customerName: '王美玲',
      customerPhone: '0955-222-444',
      items: [
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 3 },
        { menuId: '8', name: '香濃起士', price: 45, quantity: 1 }
      ],
      total: 180,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '11:20',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    // 今日訂單 - 11:30-12:00
    {
      _id: '23',
      customerName: '張文傑',
      customerPhone: '0933-333-555',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 },
        { menuId: '15', name: '玉米鬚茶', price: 40, quantity: 1 }
      ],
      total: 190,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '11:45',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    {
      _id: '24',
      customerName: '林淑惠',
      customerPhone: '0922-444-666',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 2 },
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '11:50',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 12:00-12:30
    {
      _id: '25',
      customerName: '黃建華',
      customerPhone: '0944-555-777',
      items: [
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 3 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 2 }
      ],
      total: 225,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '12:15',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    {
      _id: '26',
      customerName: '陳雅婷',
      customerPhone: '0955-666-888',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 1 },
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 1 },
        { menuId: '16', name: '濟州柚子茶', price: 40, quantity: 1 }
      ],
      total: 140,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '12:20',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    // 今日訂單 - 12:30-13:00
    {
      _id: '27',
      customerName: '李志強',
      customerPhone: '0933-777-999',
      items: [
        { menuId: '8', name: '香濃起士', price: 45, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 }
      ],
      total: 150,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '12:45',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '28',
      customerName: '王美惠',
      customerPhone: '0922-888-000',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 1 },
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 },
        { menuId: '11', name: '韓式泡菜', price: 25, quantity: 1 }
      ],
      total: 115,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '12:50',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    // 今日訂單 - 13:00-13:30
    {
      _id: '29',
      customerName: '張文華',
      customerPhone: '0944-999-111',
      items: [
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 3 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 1 }
      ],
      total: 180,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '13:15',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '30',
      customerName: '林淑芬',
      customerPhone: '0955-000-222',
      items: [
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 2 },
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 1 },
        { menuId: '14', name: '南瓜紅豆茶', price: 40, quantity: 1 }
      ],
      total: 175,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '13:20',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    // 今日訂單 - 13:30-14:00
    {
      _id: '31',
      customerName: '黃建國',
      customerPhone: '0933-111-333',
      items: [
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 }
      ],
      total: 170,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '13:45',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    {
      _id: '32',
      customerName: '陳雅文',
      customerPhone: '0922-222-444',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 1 },
        { menuId: '8', name: '香濃起士', price: 45, quantity: 2 },
        { menuId: '15', name: '玉米鬚茶', price: 40, quantity: 1 }
      ],
      total: 175,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '13:50',
      createdAt: new Date().toISOString(),
      notes: '加哇沙比'
    },
    // 今日訂單 - 14:00-14:30
    {
      _id: '33',
      customerName: '李志豪',
      customerPhone: '0944-333-555',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 2 }
      ],
      total: 135,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '14:15',
      createdAt: new Date().toISOString(),
      notes: '不切'
    },
    {
      _id: '34',
      customerName: '王美玲',
      customerPhone: '0955-444-666',
      items: [
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 },
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 1 },
        { menuId: '16', name: '濟州柚子茶', price: 40, quantity: 1 }
      ],
      total: 130,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '14:20',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 今日訂單 - 14:30-15:00
    {
      _id: '35',
      customerName: '張文雄',
      customerPhone: '0933-555-777',
      items: [
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 }
      ],
      total: 150,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '14:45',
      createdAt: new Date().toISOString(),
      notes: '去辣'
    },
    {
      _id: '36',
      customerName: '林淑娟',
      customerPhone: '0922-666-888',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 1 },
        { menuId: '2', name: '油揚豆皮', price: 55, quantity: 1 },
        { menuId: '12', name: '醋醃海帶芽', price: 25, quantity: 1 }
      ],
      total: 125,
      status: 'completed',
      pickupDate: new Date().toISOString().split('T')[0],
      pickupTime: '14:50',
      createdAt: new Date().toISOString(),
      notes: '加起司'
    },
    // 明日訂單
    {
      _id: '37',
      customerName: '黃建明',
      customerPhone: '0944-777-999',
      items: [
        { menuId: '8', name: '香濃起士', price: 45, quantity: 3 },
        { menuId: '6', name: '清爽鮪魚', price: 45, quantity: 2 }
      ],
      total: 225,
      status: 'confirmed',
      pickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      pickupTime: '07:00',
      createdAt: new Date().toISOString(),
      notes: '明天取餐'
    },
    {
      _id: '38',
      customerName: '陳雅君',
      customerPhone: '0955-888-000',
      items: [
        { menuId: '5', name: '醬油炸雞', price: 45, quantity: 2 },
        { menuId: '9', name: '泡菜牛肉', price: 60, quantity: 1 }
      ],
      total: 150,
      status: 'confirmed',
      pickupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      pickupTime: '08:30',
      createdAt: new Date().toISOString(),
      notes: '明天取餐'
    },
    // 後天訂單
    {
      _id: '39',
      customerName: '李志偉',
      customerPhone: '0933-999-111',
      items: [
        { menuId: '1', name: '蔬菜多多', price: 45, quantity: 2 },
        { menuId: '3', name: '辣炒豬肉', price: 45, quantity: 1 }
      ],
      total: 135,
      status: 'confirmed',
      pickupDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      pickupTime: '09:00',
      createdAt: new Date().toISOString(),
      notes: '後天取餐'
    },
    {
      _id: '40',
      customerName: '王美惠',
      customerPhone: '0922-000-222',
      items: [
        { menuId: '4', name: '釜山辣魚板', price: 45, quantity: 1 },
        { menuId: '7', name: '德式燻腸', price: 45, quantity: 1 }
      ],
      total: 90,
      status: 'confirmed',
      pickupDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      pickupTime: '10:15',
      createdAt: new Date().toISOString(),
      notes: '後天取餐'
    }
  ],
  admin: {
    username: 'admin',
    password: 'admin123'
  },
  menuOrder: null // 手動排序順序，null 表示使用默認排序
};

module.exports = mockData;

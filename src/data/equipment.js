// 健身房常見器材清單，id 會被動作資料庫 (exercises.js) 引用
export const EQUIPMENT_CATEGORIES = [
  { id: 'free', name: '自由重量' },
  { id: 'rack', name: '架子與訓練椅' },
  { id: 'machine', name: '重訓機械' },
  { id: 'cardio', name: '有氧器材' },
  { id: 'small', name: '小型輔具' },
]

export const EQUIPMENT = [
  { id: 'dumbbell', name: '啞鈴', category: 'free' },
  { id: 'barbell', name: '槓鈴與槓片', category: 'free' },
  { id: 'kettlebell', name: '壺鈴', category: 'free' },

  { id: 'rack', name: '深蹲架', category: 'rack' },
  { id: 'bench', name: '臥推椅', category: 'rack' },
  { id: 'smith', name: '史密斯機', category: 'rack' },
  { id: 'pullupBar', name: '引體向上架', category: 'rack' },
  { id: 'dipStation', name: '雙槓撐體架', category: 'rack' },

  { id: 'cable', name: '龍門架 / 纜繩機', category: 'machine' },
  { id: 'latPulldown', name: '滑輪下拉機', category: 'machine' },
  { id: 'seatedRow', name: '坐姿划船機', category: 'machine' },
  { id: 'chestPress', name: '坐姿胸推機', category: 'machine' },
  { id: 'pecDeck', name: '蝴蝶機', category: 'machine' },
  { id: 'shoulderPress', name: '肩推機', category: 'machine' },
  { id: 'legPress', name: '腿推機', category: 'machine' },
  { id: 'legExtension', name: '腿伸展機', category: 'machine' },
  { id: 'legCurl', name: '腿彎舉機', category: 'machine' },

  { id: 'treadmill', name: '跑步機', category: 'cardio' },
  { id: 'bike', name: '飛輪 / 健身車', category: 'cardio' },
  { id: 'rower', name: '划船機', category: 'cardio' },
  { id: 'elliptical', name: '橢圓機', category: 'cardio' },

  { id: 'band', name: '彈力帶', category: 'small' },
  { id: 'jumpRope', name: '跳繩', category: 'small' },
  { id: 'abWheel', name: '健腹輪', category: 'small' },
  
]

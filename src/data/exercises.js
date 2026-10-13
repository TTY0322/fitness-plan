// 動作資料庫
// pattern：動作類型（菜單模板用它來挑動作）
// equip：需要「全部」具備的器材；空陣列代表徒手
// 同一個 pattern 內，排越前面越優先被選用
// timed：以秒數計算的動作；perSide：左右各做一次
export const EXERCISES = [
  // 深蹲類
  { id: 'bb-squat', name: '槓鈴背蹲舉', pattern: 'squat', equip: ['barbell', 'rack'], tip: '膝蓋與腳尖同方向，蹲到大腿約與地面平行' },
  { id: 'smith-squat', name: '史密斯深蹲', pattern: 'squat', equip: ['smith'], tip: '雙腳略站在槓的前方，背部保持挺直' },
  { id: 'leg-press', name: '腿推', pattern: 'squat', equip: ['legPress'], tip: '下放時下背不要離開椅背，推起時膝蓋不鎖死' },
  { id: 'goblet-squat', name: '啞鈴高腳杯深蹲', pattern: 'squat', equip: ['dumbbell'], tip: '啞鈴貼近胸口，上半身保持直立' },
  { id: 'kb-goblet-squat', name: '壺鈴高腳杯深蹲', pattern: 'squat', equip: ['kettlebell'], tip: '握住壺鈴把手兩側，手肘往內收' },
  { id: 'band-squat', name: '彈力帶深蹲', pattern: 'squat', equip: ['band'], tip: '踩住彈力帶，雙手拉至肩膀高度再下蹲' },
  { id: 'bw-squat', name: '徒手深蹲', pattern: 'squat', equip: [], tip: '控制下蹲速度約 3 秒，臀部往後坐' },

  // 髖鉸鏈類
  { id: 'bb-rdl', name: '槓鈴羅馬尼亞硬舉', pattern: 'hinge', equip: ['barbell'], tip: '膝蓋微彎、臀部往後推，感受大腿後側伸展' },
  { id: 'bb-deadlift', name: '傳統硬舉', pattern: 'hinge', equip: ['barbell'], tip: '槓貼近小腿，背部打直，用腿推地站起' },
  { id: 'db-rdl', name: '啞鈴羅馬尼亞硬舉', pattern: 'hinge', equip: ['dumbbell'], tip: '啞鈴沿大腿下滑，背部保持中立' },
  { id: 'kb-swing', name: '壺鈴擺盪', pattern: 'hinge', equip: ['kettlebell'], tip: '力量來自臀部爆發，不是用手臂舉' },
  { id: 'bb-hip-thrust', name: '槓鈴臀推', pattern: 'hinge', equip: ['barbell', 'bench'], tip: '上背靠椅，頂起時臀部夾緊停 1 秒' },
  { id: 'cable-pullthrough', name: '纜繩拉穿', pattern: 'hinge', equip: ['cable'], tip: '背對滑輪，用臀部往前推把繩子拉過來' },
  { id: 'glute-bridge', name: '臀橋', pattern: 'hinge', equip: [], tip: '腳跟踩地，頂起時臀部夾緊停 2 秒' },

  // 單腳 / 弓箭步類
  { id: 'bulgarian', name: '保加利亞分腿蹲', pattern: 'lunge', equip: ['dumbbell', 'bench'], perSide: true, tip: '後腳放椅上，前腳承重往下蹲' },
  { id: 'db-lunge', name: '啞鈴弓箭步', pattern: 'lunge', equip: ['dumbbell'], perSide: true, tip: '跨步後膝蓋接近地面，前膝不內夾' },
  { id: 'smith-split', name: '史密斯分腿蹲', pattern: 'lunge', equip: ['smith'], perSide: true, tip: '前後腳距離拉開，垂直上下移動' },
  { id: 'step-up', name: '登階', pattern: 'lunge', equip: ['bench'], perSide: true, tip: '用前腳的力量站上去，後腳不要蹬地' },
  { id: 'bw-lunge', name: '徒手弓箭步', pattern: 'lunge', equip: [], perSide: true, tip: '身體保持直立，左右交替' },

  // 大腿前側孤立
  { id: 'leg-extension', name: '腿伸展', pattern: 'quadIso', equip: ['legExtension'], tip: '伸直時停 1 秒，慢慢放下' },
  { id: 'wall-sit', name: '靠牆深蹲', pattern: 'quadIso', equip: [], timed: '30–60 秒', tip: '大腿與地面平行，背部貼牆' },

  // 大腿後側孤立
  { id: 'leg-curl', name: '腿彎舉', pattern: 'hamIso', equip: ['legCurl'], tip: '臀部貼緊椅墊，彎曲到底停 1 秒' },
  { id: 'sl-glute-bridge', name: '單腳臀橋', pattern: 'hamIso', equip: [], perSide: true, tip: '另一腳抬起，用支撐腳的臀腿發力' },

  // 水平推
  { id: 'bb-bench', name: '槓鈴臥推', pattern: 'hPush', equip: ['barbell', 'bench'], tip: '肩胛骨收緊，槓下放到胸口中下方' },
  { id: 'db-bench', name: '啞鈴臥推', pattern: 'hPush', equip: ['dumbbell', 'bench'], tip: '手肘約與身體呈 45 度，推起時啞鈴靠近' },
  { id: 'smith-bench', name: '史密斯臥推', pattern: 'hPush', equip: ['smith', 'bench'], tip: '調整椅子讓槓落在胸口中下方' },
  { id: 'chest-press', name: '坐姿胸推機', pattern: 'hPush', equip: ['chestPress'], tip: '握把對齊胸口高度，背部貼緊椅背' },
  { id: 'incline-db', name: '上斜啞鈴臥推', pattern: 'hPush', equip: ['dumbbell', 'bench'], tip: '椅背調 30 度左右，加強上胸' },
  { id: 'band-press', name: '彈力帶胸推', pattern: 'hPush', equip: ['band'], tip: '彈力帶固定在背後，往前推到手臂伸直' },
  { id: 'pushup', name: '伏地挺身', pattern: 'hPush', equip: [], tip: '身體保持一直線，太難可以先跪姿進行' },

  // 垂直推
  { id: 'bb-ohp', name: '槓鈴站姿肩推', pattern: 'vPush', equip: ['barbell'], tip: '核心收緊，不要過度後仰' },
  { id: 'db-ohp', name: '坐姿啞鈴肩推', pattern: 'vPush', equip: ['dumbbell'], tip: '下放到耳朵高度，推起時不聳肩' },
  { id: 'machine-ohp', name: '機械肩推', pattern: 'vPush', equip: ['shoulderPress'], tip: '調整座椅讓握把與肩膀同高' },
  { id: 'smith-ohp', name: '史密斯肩推', pattern: 'vPush', equip: ['smith'], tip: '坐在椅子上，槓落在下巴前方' },
  { id: 'kb-press', name: '壺鈴肩推', pattern: 'vPush', equip: ['kettlebell'], perSide: true, tip: '壺鈴靠在前臂外側，垂直推起' },
  { id: 'band-ohp', name: '彈力帶肩推', pattern: 'vPush', equip: ['band'], tip: '踩住彈力帶，往上推到手臂伸直' },
  { id: 'pike-pushup', name: '派克伏地挺身', pattern: 'vPush', equip: [], tip: '臀部抬高成倒 V，頭往地面方向下放' },

  // 水平拉
  { id: 'bb-row', name: '槓鈴划船', pattern: 'hPull', equip: ['barbell'], tip: '上身前傾約 45 度，把槓拉向肚臍' },
  { id: 'machine-row', name: '坐姿划船機', pattern: 'hPull', equip: ['seatedRow'], tip: '先收肩胛再拉，胸口不要離開胸墊' },
  { id: 'db-row', name: '單臂啞鈴划船', pattern: 'hPull', equip: ['dumbbell'], perSide: true, tip: '手肘往後上方拉，感受背部收縮' },
  { id: 'cable-row', name: '纜繩坐姿划船', pattern: 'hPull', equip: ['cable'], tip: '上身保持直立，不要用身體前後擺動' },
  { id: 'kb-row', name: '壺鈴划船', pattern: 'hPull', equip: ['kettlebell'], perSide: true, tip: '一手撐住，另一手把壺鈴拉向腰部' },
  { id: 'smith-inverted-row', name: '史密斯反向划船', pattern: 'hPull', equip: ['smith'], tip: '身體在槓下方成一直線，胸口拉向槓' },
  { id: 'band-row', name: '彈力帶划船', pattern: 'hPull', equip: ['band'], tip: '彈力帶固定在前方，手肘往後拉' },
  { id: 'prone-ytw', name: '俯臥 Y-T-W 上舉', pattern: 'hPull', equip: [], tip: '趴在地上，雙手依序擺成 Y、T、W 字形' },

  // 垂直拉
  { id: 'pullup', name: '引體向上', pattern: 'vPull', equip: ['pullupBar'], tip: '做不到可以用彈力帶輔助或只做離心' },
  { id: 'lat-pulldown', name: '滑輪下拉', pattern: 'vPull', equip: ['latPulldown'], tip: '把槓拉到上胸，手肘往下往後收' },
  { id: 'straight-arm-pulldown', name: '纜繩直臂下拉', pattern: 'vPull', equip: ['cable'], tip: '手臂伸直，用背部把把手壓到大腿' },
  { id: 'band-pulldown', name: '彈力帶高位下拉', pattern: 'vPull', equip: ['band'], tip: '彈力帶固定在高處，往下拉到胸口' },
  { id: 'superman', name: '俯臥超人式', pattern: 'vPull', equip: [], tip: '同時抬起手腳，停 2 秒再放下' },

  // 胸部孤立
  { id: 'pec-deck', name: '蝴蝶機夾胸', pattern: 'chestFly', equip: ['pecDeck'], tip: '手肘微彎，夾到中間時擠壓胸肌' },
  { id: 'cable-fly', name: '纜繩夾胸', pattern: 'chestFly', equip: ['cable'], tip: '身體微前傾，雙手畫弧線往中間夾' },
  { id: 'db-fly', name: '啞鈴飛鳥', pattern: 'chestFly', equip: ['dumbbell', 'bench'], tip: '下放到感覺胸部伸展即可，不要過深' },
  { id: 'band-fly', name: '彈力帶夾胸', pattern: 'chestFly', equip: ['band'], tip: '彈力帶固定在背後，雙手往前合起' },

  // 肩膀側束
  { id: 'db-lateral', name: '啞鈴側平舉', pattern: 'lateral', equip: ['dumbbell'], tip: '用輕重量，舉到肩膀高度，不要聳肩' },
  { id: 'cable-lateral', name: '纜繩側平舉', pattern: 'lateral', equip: ['cable'], perSide: true, tip: '從身體對側拉起，全程保持張力' },
  { id: 'band-lateral', name: '彈力帶側平舉', pattern: 'lateral', equip: ['band'], tip: '踩住彈力帶，往兩側舉起' },

  // 肩膀後束
  { id: 'face-pull', name: '纜繩面拉', pattern: 'rearDelt', equip: ['cable'], tip: '用繩索拉向臉部，手肘高於手腕' },
  { id: 'reverse-pec-deck', name: '蝴蝶機反向飛鳥', pattern: 'rearDelt', equip: ['pecDeck'], tip: '面向椅背坐，雙手往後打開' },
  { id: 'db-rear-fly', name: '俯身啞鈴反向飛鳥', pattern: 'rearDelt', equip: ['dumbbell'], tip: '上身前傾，雙手往兩側打開' },
  { id: 'band-pull-apart', name: '彈力帶擴胸拉開', pattern: 'rearDelt', equip: ['band'], tip: '雙手伸直，把彈力帶往兩側拉開' },

  // 二頭肌
  { id: 'bb-curl', name: '槓鈴彎舉', pattern: 'biceps', equip: ['barbell'], tip: '手肘固定在身體兩側，不要甩動' },
  { id: 'db-curl', name: '啞鈴彎舉', pattern: 'biceps', equip: ['dumbbell'], tip: '舉起時手掌轉向上，頂端停 1 秒' },
  { id: 'hammer-curl', name: '錘式彎舉', pattern: 'biceps', equip: ['dumbbell'], tip: '掌心相對，加強前臂與肱肌' },
  { id: 'cable-curl', name: '纜繩彎舉', pattern: 'biceps', equip: ['cable'], tip: '全程保持張力，慢慢放下' },
  { id: 'band-curl', name: '彈力帶彎舉', pattern: 'biceps', equip: ['band'], tip: '踩住彈力帶，像啞鈴彎舉一樣發力' },

  // 三頭肌
  { id: 'cable-pushdown', name: '纜繩三頭下壓', pattern: 'triceps', equip: ['cable'], tip: '手肘貼緊身體，只有前臂移動' },
  { id: 'dips', name: '雙槓撐體', pattern: 'triceps', equip: ['dipStation'], tip: '身體保持直立較偏三頭，前傾則偏胸' },
  { id: 'db-overhead-ext', name: '啞鈴過頭三頭伸展', pattern: 'triceps', equip: ['dumbbell'], tip: '雙手握一顆啞鈴，在頭後方下放' },
  { id: 'close-grip-bench', name: '窄握臥推', pattern: 'triceps', equip: ['barbell', 'bench'], tip: '握距約與肩同寬，手肘貼近身體' },
  { id: 'band-pushdown', name: '彈力帶三頭下壓', pattern: 'triceps', equip: ['band'], tip: '彈力帶固定在高處往下壓' },
  { id: 'bench-dip', name: '椅子撐體', pattern: 'triceps', equip: ['bench'], tip: '雙手撐在椅緣，身體貼近椅子下放' },
  { id: 'diamond-pushup', name: '鑽石伏地挺身', pattern: 'triceps', equip: [], tip: '雙手拇指與食指圍成菱形' },

  // 小腿
  { id: 'smith-calf', name: '史密斯提踵', pattern: 'calves', equip: ['smith'], tip: '前腳掌踩在槓片上，增加活動範圍' },
  { id: 'legpress-calf', name: '腿推機提踵', pattern: 'calves', equip: ['legPress'], tip: '只用前腳掌踩踏板邊緣' },
  { id: 'db-calf', name: '啞鈴提踵', pattern: 'calves', equip: ['dumbbell'], tip: '頂端停 1 秒，慢慢放下' },
  { id: 'bw-calf', name: '單腳提踵', pattern: 'calves', equip: [], perSide: true, tip: '可以扶牆維持平衡' },

  // 核心
  { id: 'hanging-leg-raise', name: '懸吊抬腿', pattern: 'core', equip: ['pullupBar'], tip: '用腹部捲起骨盆，不要擺盪' },
  { id: 'cable-crunch', name: '纜繩跪姿捲腹', pattern: 'core', equip: ['cable'], tip: '跪姿用腹部往下捲，臀部不動' },
  { id: 'ab-wheel', name: '健腹輪', pattern: 'core', equip: ['abWheel'], tip: '從跪姿開始，下背不要塌陷' },
  { id: 'plank', name: '棒式', pattern: 'core', equip: [], timed: '30–60 秒', tip: '身體成一直線，臀部不要過高或過低' },
  { id: 'dead-bug', name: '死蟲式', pattern: 'core', equip: [], perSide: true, tip: '下背貼地，對側手腳同時伸出' },
  { id: 'side-plank', name: '側棒式', pattern: 'core', equip: [], timed: '每側 20–40 秒', tip: '手肘在肩膀正下方，髖部抬高' },
]

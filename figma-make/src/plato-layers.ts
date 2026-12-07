// Original pixel maps and palette from PLATO PIXELS concept.py.

export const pixelSize = 24;

export const head = [
  "........................",
  "........................",
  "........................",
  "........................",
  "......KKKKKKKKKKK.......",
  ".....KCCCCCCCCCCCK......",
  ".....KHhHhHhHhHhHK......",
  ".....KSSSSSSSSSSSK......",
  ".....KSbbbSSSbbbSK......",
  ".....KSWPWSSSWPWSK......",
  ".....KSSSSSSSSSSSK......",
  ".....KSSSSSSSSSSSK......",
  ".....KBSSSSSSSSSBK......",
  ".....KBBBBBBBBBBBK......",
  ".....KBBBBMMMBBBBK......",
  ".....KBBBBBBBBBBBK......",
  ".....KBBBBBBBBBBBK......",
  "......KBBBBBBBBBK.......",
  ".......KBBBBBBBK........",
  ".......KNBBBBBNK........",
  ".......KNNBBBNNK........",
  ".......KnNnBnNnK........",
  ".......KNNGGGNNK........",
  ".......KNNGNGNNK........",
];

export type PixelRun = readonly [row: number, column: number, pattern: string];

export const beardShade: readonly PixelRun[] = [
  [13, 6, "c"], [14, 6, "c"], [15, 6, "c"], [16, 6, "c"], [13, 16, "c"], [14, 16, "c"], [15, 16, "c"], [16, 16, "c"],
];

export const headwear = {
  "geen": [],
  "lauwerkrans": [[4, 6, "L.L.L.L.L.L"], [5, 6, "LlLlLlLlLlL"]],
  "hoofddoek": [[1, 6, "KKKKKKKKKKK"], [2, 4, "KKVVVVVVVVVVVKK"], [3, 3, "KVVVdVVVdVVVdVVK"], [4, 3, "KVVVVVVVVVVVVVK"], [5, 2, "KVV"], [5, 18, "VVK"], [6, 2, "KVd"], [6, 18, "dVK"], [7, 2, "KVV"], [7, 18, "VVK"], [8, 2, "KVV"], [8, 18, "VVK"], [9, 2, "KVd"], [9, 18, "dVK"], [10, 2, "KVV"], [10, 18, "VVK"], [11, 2, "KVV"], [11, 18, "VVK"], [12, 2, "KVd"], [12, 18, "dVK"], [13, 2, "KVV"], [13, 18, "VVK"], [14, 2, "KVV"], [14, 18, "VVK"], [15, 2, "KVd"], [15, 18, "dVK"], [16, 2, "KVV"], [16, 18, "VVK"], [17, 2, "KVV"], [17, 18, "VVK"], [18, 2, "KVd"], [18, 18, "dVK"], [19, 2, "KVV"], [19, 18, "VVK"], [20, 3, "KK"], [20, 18, "KK"]],
  "baret": [[2, 9, "XXXX"], [3, 6, "XXXXXXXXXXX"], [4, 5, "XXXXXXXXXXXXX"], [5, 5, "xxxxxxxxxxxxx"]],
  "koptelefoon": [[3, 6, "QQQQQQQQQQQ"], [4, 5, "Q"], [4, 17, "Q"], [5, 5, "Q"], [6, 5, "Q"], [7, 5, "Q"], [5, 17, "Q"], [6, 17, "Q"], [7, 17, "Q"], [8, 4, "QQ"], [9, 4, "QQ"], [10, 4, "QQ"], [11, 4, "QQ"], [8, 17, "QQ"], [9, 17, "QQ"], [10, 17, "QQ"], [11, 17, "QQ"]],
  "werkbril": [[5, 6, "KKKKKKKKKKK"], [6, 7, "YYY...YYY"]],
  "kam": [[1, 9, "X.X.X"], [2, 8, "XXXXXXX"], [3, 8, "XXXXXXX"]],
} satisfies Record<string, readonly PixelRun[]>;

export const eyewear = {
  "geen": [],
  "rond": [[8, 7, "KKK...KKK"], [9, 6, "K...KKK...K"], [10, 7, "KKK...KKK"]],
  "zonnebril": [[8, 6, "KKKKKKKKKKK"], [9, 6, "KgggKKKgggK"], [10, 7, "ggg...ggg"]],
  "koper": [[8, 7, "OOO...OOO"], [9, 6, "O...OOO...O"], [10, 7, "OOO...OOO"]],
  "vizier": [[8, 5, "KKKKKKKKKKKKK"], [9, 5, "YYYYYYYYYYYYY"], [10, 5, "KKKKKKKKKKKKK"]],
} satisfies Record<string, readonly PixelRun[]>;

export const background = {
  "blauw": "#5B6FA8",
  "salie": "#7FA898",
  "zeegroen": "#5E9C9A",
  "lavendel": "#7C68A0",
  "terra": "#B06A62",
  "oker": "#B8985A",
  "koper": "#B87D52",
  "nacht": "#4A4560",
};

export const skin = {
  "licht": "#D9A07A",
  "klei": "#C47A55",
  "donker": "#8E5236",
  "marmer": "#E8E1D4",
  "onyx": "#4E4858",
  "goud": "#E2AE3C",
};

export const hair = {
  "zwart": "#2A1E1A",
  "bruin": "#5A3A26",
  "kastanje": "#8A3A22",
  "grijs": "#7E7E84",
  "wit": "#D8D8DC",
  "koraal": "#D9584F",
};

export const beard = ["geen", "baard"] as const;
export const accents = ["#A8402F", "#5E3E8E", "#2E3A6E", "#6E6A34", "#3E7E6E", "#C8692E"] as const;

export type AvatarTraits = {
  achtergrond: keyof typeof background;
  huid: keyof typeof skin;
  haar: keyof typeof hair;
  hoofddeksel: keyof typeof headwear;
  bril: keyof typeof eyewear;
  baard: (typeof beard)[number];
  accent: (typeof accents)[number];
};

// The 48 published portraits use seed 427. The eight remaining presets are the original archetypes.
export const originalTraits: Record<string, AvatarTraits> = {
  "avatar-0001": {"achtergrond": "blauw", "huid": "licht", "haar": "grijs", "hoofddeksel": "geen", "bril": "geen", "baard": "baard", "accent": "#3E7E6E"},
  "avatar-0002": {"achtergrond": "oker", "huid": "donker", "haar": "bruin", "hoofddeksel": "baret", "bril": "geen", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0003": {"achtergrond": "zeegroen", "huid": "marmer", "haar": "bruin", "hoofddeksel": "koptelefoon", "bril": "geen", "baard": "baard", "accent": "#6E6A34"},
  "avatar-0004": {"achtergrond": "salie", "huid": "onyx", "haar": "kastanje", "hoofddeksel": "hoofddoek", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0005": {"achtergrond": "nacht", "huid": "licht", "haar": "kastanje", "hoofddeksel": "kam", "bril": "zonnebril", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0006": {"achtergrond": "terra", "huid": "donker", "haar": "zwart", "hoofddeksel": "werkbril", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0007": {"achtergrond": "oker", "huid": "onyx", "haar": "bruin", "hoofddeksel": "geen", "bril": "geen", "baard": "baard", "accent": "#6E6A34"},
  "avatar-0008": {"achtergrond": "zeegroen", "huid": "marmer", "haar": "zwart", "hoofddeksel": "kam", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0009": {"achtergrond": "oker", "huid": "marmer", "haar": "zwart", "hoofddeksel": "geen", "bril": "rond", "baard": "baard", "accent": "#2E3A6E"},
  "avatar-0010": {"achtergrond": "salie", "huid": "licht", "haar": "kastanje", "hoofddeksel": "geen", "bril": "koper", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0011": {"achtergrond": "salie", "huid": "onyx", "haar": "zwart", "hoofddeksel": "hoofddoek", "bril": "zonnebril", "baard": "baard", "accent": "#3E7E6E"},
  "avatar-0012": {"achtergrond": "lavendel", "huid": "donker", "haar": "grijs", "hoofddeksel": "lauwerkrans", "bril": "koper", "baard": "geen", "accent": "#C8692E"},
  "avatar-0013": {"achtergrond": "lavendel", "huid": "licht", "haar": "bruin", "hoofddeksel": "lauwerkrans", "bril": "zonnebril", "baard": "baard", "accent": "#C8692E"},
  "avatar-0014": {"achtergrond": "oker", "huid": "licht", "haar": "bruin", "hoofddeksel": "geen", "bril": "geen", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0015": {"achtergrond": "terra", "huid": "klei", "haar": "bruin", "hoofddeksel": "hoofddoek", "bril": "rond", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0016": {"achtergrond": "salie", "huid": "licht", "haar": "bruin", "hoofddeksel": "werkbril", "bril": "koper", "baard": "geen", "accent": "#2E3A6E"},
  "avatar-0017": {"achtergrond": "koper", "huid": "donker", "haar": "bruin", "hoofddeksel": "lauwerkrans", "bril": "geen", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0018": {"achtergrond": "lavendel", "huid": "donker", "haar": "grijs", "hoofddeksel": "baret", "bril": "geen", "baard": "baard", "accent": "#A8402F"},
  "avatar-0019": {"achtergrond": "terra", "huid": "licht", "haar": "zwart", "hoofddeksel": "geen", "bril": "rond", "baard": "baard", "accent": "#3E7E6E"},
  "avatar-0020": {"achtergrond": "koper", "huid": "licht", "haar": "kastanje", "hoofddeksel": "koptelefoon", "bril": "geen", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0021": {"achtergrond": "salie", "huid": "marmer", "haar": "grijs", "hoofddeksel": "werkbril", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0022": {"achtergrond": "blauw", "huid": "donker", "haar": "bruin", "hoofddeksel": "werkbril", "bril": "geen", "baard": "baard", "accent": "#6E6A34"},
  "avatar-0023": {"achtergrond": "nacht", "huid": "klei", "haar": "bruin", "hoofddeksel": "hoofddoek", "bril": "zonnebril", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0024": {"achtergrond": "nacht", "huid": "donker", "haar": "grijs", "hoofddeksel": "baret", "bril": "geen", "baard": "geen", "accent": "#2E3A6E"},
  "avatar-0025": {"achtergrond": "terra", "huid": "donker", "haar": "zwart", "hoofddeksel": "geen", "bril": "geen", "baard": "geen", "accent": "#6E6A34"},
  "avatar-0026": {"achtergrond": "terra", "huid": "donker", "haar": "koraal", "hoofddeksel": "baret", "bril": "vizier", "baard": "geen", "accent": "#2E3A6E"},
  "avatar-0027": {"achtergrond": "blauw", "huid": "licht", "haar": "kastanje", "hoofddeksel": "baret", "bril": "geen", "baard": "geen", "accent": "#2E3A6E"},
  "avatar-0028": {"achtergrond": "zeegroen", "huid": "donker", "haar": "grijs", "hoofddeksel": "geen", "bril": "geen", "baard": "geen", "accent": "#A8402F"},
  "avatar-0029": {"achtergrond": "terra", "huid": "klei", "haar": "grijs", "hoofddeksel": "hoofddoek", "bril": "geen", "baard": "geen", "accent": "#5E3E8E"},
  "avatar-0030": {"achtergrond": "terra", "huid": "marmer", "haar": "zwart", "hoofddeksel": "geen", "bril": "vizier", "baard": "baard", "accent": "#C8692E"},
  "avatar-0031": {"achtergrond": "koper", "huid": "licht", "haar": "kastanje", "hoofddeksel": "geen", "bril": "zonnebril", "baard": "baard", "accent": "#2E3A6E"},
  "avatar-0032": {"achtergrond": "terra", "huid": "donker", "haar": "bruin", "hoofddeksel": "baret", "bril": "geen", "baard": "baard", "accent": "#6E6A34"},
  "avatar-0033": {"achtergrond": "blauw", "huid": "marmer", "haar": "wit", "hoofddeksel": "koptelefoon", "bril": "zonnebril", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0034": {"achtergrond": "blauw", "huid": "klei", "haar": "bruin", "hoofddeksel": "geen", "bril": "geen", "baard": "baard", "accent": "#A8402F"},
  "avatar-0035": {"achtergrond": "terra", "huid": "klei", "haar": "grijs", "hoofddeksel": "geen", "bril": "zonnebril", "baard": "baard", "accent": "#A8402F"},
  "avatar-0036": {"achtergrond": "salie", "huid": "licht", "haar": "kastanje", "hoofddeksel": "geen", "bril": "koper", "baard": "geen", "accent": "#3E7E6E"},
  "avatar-0037": {"achtergrond": "oker", "huid": "marmer", "haar": "bruin", "hoofddeksel": "lauwerkrans", "bril": "rond", "baard": "baard", "accent": "#A8402F"},
  "avatar-0038": {"achtergrond": "salie", "huid": "marmer", "haar": "kastanje", "hoofddeksel": "kam", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0039": {"achtergrond": "terra", "huid": "klei", "haar": "wit", "hoofddeksel": "hoofddoek", "bril": "geen", "baard": "geen", "accent": "#6E6A34"},
  "avatar-0040": {"achtergrond": "blauw", "huid": "klei", "haar": "zwart", "hoofddeksel": "geen", "bril": "koper", "baard": "baard", "accent": "#C8692E"},
  "avatar-0041": {"achtergrond": "terra", "huid": "licht", "haar": "zwart", "hoofddeksel": "geen", "bril": "geen", "baard": "geen", "accent": "#6E6A34"},
  "avatar-0042": {"achtergrond": "oker", "huid": "marmer", "haar": "bruin", "hoofddeksel": "lauwerkrans", "bril": "zonnebril", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0043": {"achtergrond": "koper", "huid": "klei", "haar": "bruin", "hoofddeksel": "kam", "bril": "geen", "baard": "baard", "accent": "#5E3E8E"},
  "avatar-0044": {"achtergrond": "oker", "huid": "klei", "haar": "grijs", "hoofddeksel": "baret", "bril": "geen", "baard": "baard", "accent": "#2E3A6E"},
  "avatar-0045": {"achtergrond": "oker", "huid": "licht", "haar": "zwart", "hoofddeksel": "geen", "bril": "geen", "baard": "baard", "accent": "#A8402F"},
  "avatar-0046": {"achtergrond": "blauw", "huid": "donker", "haar": "zwart", "hoofddeksel": "geen", "bril": "geen", "baard": "geen", "accent": "#6E6A34"},
  "avatar-0047": {"achtergrond": "lavendel", "huid": "klei", "haar": "zwart", "hoofddeksel": "werkbril", "bril": "geen", "baard": "geen", "accent": "#C8692E"},
  "avatar-0048": {"achtergrond": "oker", "huid": "onyx", "haar": "wit", "hoofddeksel": "werkbril", "bril": "geen", "baard": "baard", "accent": "#5E3E8E"},
  "denker": {"achtergrond": "blauw", "huid": "marmer", "haar": "grijs", "hoofddeksel": "geen", "bril": "rond", "baard": "baard", "accent": "#A8402F"},
  "rebel": {"achtergrond": "salie", "huid": "donker", "haar": "zwart", "hoofddeksel": "kam", "bril": "zonnebril", "baard": "geen", "accent": "#A8402F"},
  "bouwer": {"achtergrond": "zeegroen", "huid": "klei", "haar": "bruin", "hoofddeksel": "werkbril", "bril": "geen", "baard": "baard", "accent": "#A8402F"},
  "ontdekker": {"achtergrond": "lavendel", "huid": "licht", "haar": "kastanje", "hoofddeksel": "hoofddoek", "bril": "koper", "baard": "geen", "accent": "#6E6A34"},
  "beschermer": {"achtergrond": "terra", "huid": "klei", "haar": "grijs", "hoofddeksel": "lauwerkrans", "bril": "geen", "baard": "baard", "accent": "#A8402F"},
  "schepper": {"achtergrond": "oker", "huid": "licht", "haar": "zwart", "hoofddeksel": "baret", "bril": "geen", "baard": "geen", "accent": "#5E3E8E"},
  "verbinder": {"achtergrond": "koper", "huid": "klei", "haar": "zwart", "hoofddeksel": "koptelefoon", "bril": "geen", "baard": "geen", "accent": "#A8402F"},
  "vrijdenker": {"achtergrond": "nacht", "huid": "goud", "haar": "wit", "hoofddeksel": "geen", "bril": "vizier", "baard": "baard", "accent": "#A8402F"},
};

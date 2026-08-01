window.VIDEO_META = {
    title: '8月黄油前瞻',
    upName: '轩张',
    bilibiliLabel: 'bilibili',
    introDuration: 5000,
    endingDuration: 8000,
    bgm: 'Main Theme - Luis Clemente',
    inspiration: '1.图灵坐标-浪浪妈雷达图\n2.退入电子荒原-雷达图制作教学'
};

window.GAME_CONFIG = {
    RADAR_SCALE: 1.15,
    RADAR_GRID_LEVELS: 5,
    RADAR_GRID_LINE_WIDTH: 2.4,
    RADAR_GRID_LINE_OPACITY: 0.38,
    PARTICLE_OPACITY_MULT: 0,
    PARTICLE_SIZE_MULT: 0,
    VERTEX_COUNT: 6,
    INTRO_WAIT_TIME: 1000,
    PAGE_TRANSITION_DURATION: 400,
    DIM_NAMES: ["剧情", "玩法", "色气", "体量", "创新性", "CG质量"],
    GRADE_POSITIONS: { 'S': 0.9, 'A': 0.7, 'B': 0.5, 'C': 0.3, 'D': 0.1 },
    BASE_MAX_SCORES: [1, 1, 1, 1, 1, 1],
    MIN_SCORES: [0, 0, 0, 0, 0, 0],
    ANIM_DURATION: 1500,
    DEFAULT_DURATION: 10000,
    COVER_DISPLAY_DURATION: 2800,
    COVER_FADE_DURATION: 600,
    SHOW_DESC: false,
    LABEL_MARGIN: 132,
    LABEL_FONT_SIZE: 80,
    SCORE_FONT_SIZE: 38,
    CG_DEFAULT_DURATION: 5000,
    IMAGE_EXTENSIONS: ['webp', 'jpg', 'png', 'jpeg']
};

window.GAME_LIST = [
    {
        name: "時姦勇者",
        grades: ['A', 'B', 'A', 'S', 'A', 'B'],
        overallGrade: 'A',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-1-main',
        cgImages: [
            { basePath: './pic/game-1-cg-1', alt: '時姦勇者 CG 1' },
            { basePath: './pic/game-1-cg-2', alt: '時姦勇者 CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'AVANTGRADE',
        releaseYear: '8月28日',
        platform: 'DLsite',
        genre: 'RPG',
        language: '日'
    },
    {
        name: "HOME",
        grades: ['S', 'S', 'B', 'A', 'A', 'A'],
        overallGrade: 'A',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-2-main',
        cgImages: [
            { basePath: './pic/game-2-cg-1', alt: 'HOME CG 1' },
            { basePath: './pic/game-2-cg-2', alt: 'HOME CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'SORAREVO',
        releaseYear: '8月下旬',
        platform: 'DLsite',
        genre: 'SLG',
        language: '日'
    },
    {
        name: "重生酒馆",
        grades: ['B', 'C', 'C', 'B', 'B', 'C'],
        overallGrade: 'C',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-3-main',
        cgImages: [
            { basePath: './pic/game-3-cg-1', alt: '重生酒馆 CG 1' },
            { basePath: './pic/game-3-cg-2', alt: '重生酒馆 CG 2' }
        ],
        usesLargeAI: '是',
        developer: 'Seikou Soft.',
        releaseYear: '8月10日',
        platform: 'Steam',
        genre: 'SLG',
        language: '中日英'
    },
    {
        name: "Red Masked Ronin: Desires and Shadows",
        grades: ['B', 'B', 'B', 'A', 'A', 'B'],
        overallGrade: 'B',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-4-main',
        cgImages: [
            { basePath: './pic/game-4-cg-1', alt: 'Red Masked Ronin: Desires and Shadows CG 1' },
            { basePath: './pic/game-4-cg-2', alt: 'Red Masked Ronin: Desires and Shadows CG 2' }
        ],
        usesLargeAI: '否',
        developer: '一歩も下がるな!!!',
        releaseYear: '8月7日',
        platform: 'Steam',
        genre: 'ARPG',
        language: '日，英'
    },
    {
        name: "ケモミミ少女とのあまあま同棲生活",
        grades: ['A', 'B', 'A', 'C', 'B', 'B'],
        overallGrade: 'B',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-5-main',
        cgImages: [
            { basePath: './pic/game-5-cg-1', alt: 'ケモミミ少女とのあまあま同棲生活 CG 1' },
            { basePath: './pic/game-5-cg-2', alt: 'ケモミミ少女とのあまあま同棲生活 CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'Twinkle STARs',
        releaseYear: '8月下旬',
        platform: 'DLsite',
        genre: 'SLG',
        language: '日'
    },
    {
        name: "状態異常 =Abnormal Condition= ～酩酊/憑依/改変/苗床編～",
        grades: ['A', 'B', 'A', 'B', 'A', 'B'],
        overallGrade: 'B',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-6-main',
        cgImages: [
            { basePath: './pic/game-6-cg-1', alt: '状態異常 =Abnormal Condition= ～酩酊/憑依/改変/苗床編～ CG 1' },
            { basePath: './pic/game-6-cg-2', alt: '状態異常 =Abnormal Condition= ～酩酊/憑依/改変/苗床編～ CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'オクトピグ',
        releaseYear: '8月中旬',
        platform: 'DLsite',
        genre: 'RPG',
        language: '日'
    },
    {
        name: "～孕ませアトリエ～ 見習い錬金術師のボクと…ドスケベ爆乳女錬金術師×3による♪…秘密の子作り孕ませアトリエ♪",
        grades: ['A', 'B', 'S', 'S', 'B', 'A'],
        overallGrade: 'A',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-7-main',
        cgImages: [
            { basePath: './pic/game-7-cg-1', alt: '～孕ませアトリエ～ CG 1' },
            { basePath: './pic/game-7-cg-2', alt: '～孕ませアトリエ～ CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'マヨタマ',
        releaseYear: '8月下旬',
        platform: 'DLsite',
        genre: '拔作',
        language: '日'
    },
    {
        name: "デメテル地下牢脱出記",
        grades: ['B', 'A', 'B', 'S', 'A', 'B'],
        overallGrade: 'A',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-8-main',
        cgImages: [
            { basePath: './pic/game-8-cg-1', alt: 'デメテル地下牢脱出記 CG 1' },
            { basePath: './pic/game-8-cg-2', alt: 'デメテル地下牢脱出記 CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'あぷりこ工房',
        releaseYear: '8月上旬',
        platform: 'DLsite',
        genre: 'SLG',
        language: '日'
    },
    {
        name: "ライフガード・レジェンド",
        grades: ['A', 'S', 'S', 'A', 'A', 'S'],
        overallGrade: 'S',
        desc: "-",
        colorIndex: 4,
        duration: 10000,
        imageBasePath: './pic/game-9-main',
        cgImages: [
            { basePath: './pic/game-9-cg-1', alt: 'ライフガード・レジェンド CG 1' },
            { basePath: './pic/game-9-cg-2', alt: 'ライフガード・レジェンド CG 2' }
        ],
        usesLargeAI: '否',
        developer: 'Big S Studio',
        releaseYear: '8月18日',
        platform: 'DLsite',
        genre: 'SLG',
        language: '日'
    }
];

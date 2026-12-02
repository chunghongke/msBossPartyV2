import { Boss, BossGroup } from '@/types/boss';

export function getBossGroupKey(bossId: string): string {
  return bossId.replace(/_(easy|normal|hard|extreme)$/, '');
}

export function getBossCleanName(name: string): string {
  if (name && name.startsWith('(') && name.length >= 3 && name.indexOf(')') === 2) {
    return name.slice(3);
  }
  return name;
}

export const BOSSES: Boss[] = [
  // 史烏
  { id: 'lotus_normal', name: '(普)史烏', groupKey: 'lotus', maxPartySize: 2, difficulty: 'normal', allowReset: true, crystalValue: 16324000, erionVestiges: 0, image: './images/bosses/lotus.png' },
  { id: 'lotus_hard', name: '(困)史烏', groupKey: 'lotus', maxPartySize: 2, difficulty: 'hard', allowReset: true, crystalValue: 64330000, erionVestiges: 0, image: './images/bosses/lotus.png' },
  { id: 'lotus_extreme', name: '(極)史烏', groupKey: 'lotus', maxPartySize: 2, difficulty: 'extreme', allowReset: true, crystalValue: 323500000, erionVestiges: 0, image: './images/bosses/lotus.png' },

  // 戴米安
  { id: 'damien_normal', name: '(普)戴米安', groupKey: 'damien', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 17306000, erionVestiges: 0, image: './images/bosses/damien.png' },
  { id: 'damien_hard', name: '(困)戴米安', groupKey: 'damien', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 59990000, erionVestiges: 0, image: './images/bosses/damien.png' },

  // 露希妲
  { id: 'lucid_easy', name: '(簡)露希妲', groupKey: 'lucid', maxPartySize: 6, difficulty: 'easy', allowReset: true, crystalValue: 32280000, erionVestiges: 0, image: './images/bosses/lucid.png' },
  { id: 'lucid_normal', name: '(普)露希妲', groupKey: 'lucid', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 38580000, erionVestiges: 0, image: './images/bosses/lucid.png' },
  { id: 'lucid_hard', name: '(困)露希妲', groupKey: 'lucid', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 71680000, erionVestiges: 0, image: './images/bosses/lucid.png' },

  // 威爾
  { id: 'will_easy', name: '(簡)威爾', groupKey: 'will', maxPartySize: 6, difficulty: 'easy', allowReset: true, crystalValue: 34440000, erionVestiges: 0, image: './images/bosses/will.png' },
  { id: 'will_normal', name: '(普)威爾', groupKey: 'will', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 44520000, erionVestiges: 0, image: './images/bosses/will.png' },
  { id: 'will_hard', name: '(困)威爾', groupKey: 'will', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 89180000, erionVestiges: 0, image: './images/bosses/will.png' },

  // 綠水靈
  { id: 'guardian_angel_slime_normal', name: '(普)綠水靈', groupKey: 'guardian_angel_slime', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 25800000, erionVestiges: 0, image: './images/bosses/guardian_angel_slime.png' },
  { id: 'guardian_angel_slime_hard', name: '(困)綠水靈', groupKey: 'guardian_angel_slime', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 88550000, erionVestiges: 0, image: './images/bosses/guardian_angel_slime.png' },

  // 真希拉
  { id: 'verus_hilla_normal', name: '(普)真希拉', groupKey: 'verus_hilla', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 87080000, erionVestiges: 0, image: './images/bosses/verus_hilla.png' },
  { id: 'verus_hilla_hard', name: '(困)真希拉', groupKey: 'verus_hilla', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 101640000, erionVestiges: 0, image: './images/bosses/verus_hilla.png' },

  // 頓凱爾
  { id: 'dunkel_normal', name: '(普)頓凱爾', groupKey: 'dunkel', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 50820000, erionVestiges: 0, image: './images/bosses/dunkel.png' },
  { id: 'dunkel_hard', name: '(困)頓凱爾', groupKey: 'dunkel', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 93388000, erionVestiges: 0, image: './images/bosses/dunkel.png' },

  // 戴斯克
  { id: 'gloom_normal', name: '(普)戴斯克', groupKey: 'gloom', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 47700000, erionVestiges: 0, image: './images/bosses/gloom.png' },
  { id: 'gloom_hard', name: '(困)戴斯克', groupKey: 'gloom', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 77840000, erionVestiges: 0, image: './images/bosses/gloom.png' },

  // 黑魔法師 (每月刷新 BOSS，不佔每週 12 隻上限)
  { id: 'black_mage_hard', name: '(困)黑魔法師', groupKey: 'black_mage', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 1000000000, erionVestiges: 0, image: './images/bosses/black_mage.png', isMonthly: true, excludeFromWeeklyLimit: true },
  { id: 'black_mage_extreme', name: '(極)黑魔法師', groupKey: 'black_mage', maxPartySize: 6, difficulty: 'extreme', allowReset: true, crystalValue: 3000000000, erionVestiges: 0, image: './images/bosses/black_mage.png', isMonthly: true, excludeFromWeeklyLimit: true },

  // 賽蓮
  { id: 'seren_normal', name: '(普)賽蓮', groupKey: 'seren', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 127330000, erionVestiges: 0, image: './images/bosses/seren.png' },
  { id: 'seren_hard', name: '(困)賽蓮', groupKey: 'seren', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 249872000, erionVestiges: 0, image: './images/bosses/seren.png' },
  { id: 'seren_extreme', name: '(極)賽蓮', groupKey: 'seren', maxPartySize: 6, difficulty: 'extreme', allowReset: true, crystalValue: 818346000, erionVestiges: 30, image: './images/bosses/seren.png' },

  // 卡洛斯
  { id: 'kalos_easy', name: '(簡)卡洛斯', groupKey: 'kalos', maxPartySize: 6, difficulty: 'easy', allowReset: true, crystalValue: 225055000, erionVestiges: 0, image: './images/bosses/kalos.png' },
  { id: 'kalos_normal', name: '(普)卡洛斯', groupKey: 'kalos', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 284280000, erionVestiges: 0, image: './images/bosses/kalos.png' },
  { id: 'kalos_hard', name: '(困)卡洛斯', groupKey: 'kalos', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 550732000, erionVestiges: 0, image: './images/bosses/kalos.png' },
  { id: 'kalos_extreme', name: '(極)卡洛斯', groupKey: 'kalos', maxPartySize: 6, difficulty: 'extreme', allowReset: true, crystalValue: 1583488000, erionVestiges: 180, image: './images/bosses/kalos.png' },

  // 咖凌
  { id: 'kaling_easy', name: '(簡)咖凌', groupKey: 'kaling', maxPartySize: 6, difficulty: 'easy', allowReset: true, crystalValue: 258300000, erionVestiges: 0, image: './images/bosses/kaling.png' },
  { id: 'kaling_normal', name: '(普)咖凌', groupKey: 'kaling', maxPartySize: 6, difficulty: 'normal', allowReset: true, crystalValue: 405104000, erionVestiges: 0, image: './images/bosses/kaling.png' },
  { id: 'kaling_hard', name: '(困)咖凌', groupKey: 'kaling', maxPartySize: 6, difficulty: 'hard', allowReset: true, crystalValue: 807632000, erionVestiges: 60, image: './images/bosses/kaling.png' },
  { id: 'kaling_extreme', name: '(極)咖凌', groupKey: 'kaling', maxPartySize: 6, difficulty: 'extreme', allowReset: true, crystalValue: 2020620000, erionVestiges: 480, image: './images/bosses/kaling.png' },

  // 最初的敵對者
  { id: 'first_adversary_easy', name: '(簡)最初的敵對者', groupKey: 'first_adversary', maxPartySize: 3, difficulty: 'easy', allowReset: true, crystalValue: 240065000, erionVestiges: 0, image: './images/bosses/first_adversary.png' },
  { id: 'first_adversary_normal', name: '(普)最初的敵對者', groupKey: 'first_adversary', maxPartySize: 3, difficulty: 'normal', allowReset: true, crystalValue: 305000000, erionVestiges: 0, image: './images/bosses/first_adversary.png' },
  { id: 'first_adversary_hard', name: '(困)最初的敵對者', groupKey: 'first_adversary', maxPartySize: 3, difficulty: 'hard', allowReset: true, crystalValue: 763840000, erionVestiges: 30, image: './images/bosses/first_adversary.png' },
  { id: 'first_adversary_extreme', name: '(極)最初的敵對者', groupKey: 'first_adversary', maxPartySize: 3, difficulty: 'extreme', allowReset: true, crystalValue: 1814400000, erionVestiges: 240, image: './images/bosses/first_adversary.png' },

  // 燦爛的凶星
  { id: 'radiant_star_normal', name: '(普)燦爛的凶星', groupKey: 'radiant_star', maxPartySize: 3, difficulty: 'normal', allowReset: false, crystalValue: 397959000, erionVestiges: 0, image: './images/bosses/radiant_star.png' },
  { id: 'radiant_star_hard', name: '(困)燦爛的凶星', groupKey: 'radiant_star', maxPartySize: 3, difficulty: 'hard', allowReset: false, crystalValue: 981012000, erionVestiges: 90, image: './images/bosses/radiant_star.png' },

  // 貝蘿娜
  { id: 'bellona_easy', name: '(簡)貝蘿娜', groupKey: 'bellona', maxPartySize: 3, difficulty: 'easy', allowReset: false, crystalValue: 268500000, erionVestiges: 0, image: './images/bosses/bellona.png' },
  { id: 'bellona_normal', name: '(普)貝蘿娜', groupKey: 'bellona', maxPartySize: 3, difficulty: 'normal', allowReset: false, crystalValue: 500000000, erionVestiges: 0, image: './images/bosses/bellona.png' },
  { id: 'bellona_hard', name: '(困)貝蘿娜', groupKey: 'bellona', maxPartySize: 3, difficulty: 'hard', allowReset: false, crystalValue: 1055000000, erionVestiges: 90, image: './images/bosses/bellona.png' },

  // 林波
  { id: 'limbo_normal', name: '(普)林波', groupKey: 'limbo', maxPartySize: 3, difficulty: 'normal', allowReset: true, crystalValue: 525000000, erionVestiges: 0, image: './images/bosses/limbo.png' },
  { id: 'limbo_hard', name: '(困)林波', groupKey: 'limbo', maxPartySize: 3, difficulty: 'hard', allowReset: true, crystalValue: 898800000, erionVestiges: 60, image: './images/bosses/limbo.png' },

  // 巴德利斯
  { id: 'baldrix_normal', name: '(普)巴德利斯', groupKey: 'baldrix', maxPartySize: 3, difficulty: 'normal', allowReset: true, crystalValue: 694400000, erionVestiges: 0, image: './images/bosses/baldrix.png' },
  { id: 'baldrix_hard', name: '(困)巴德利斯', groupKey: 'baldrix', maxPartySize: 3, difficulty: 'hard', allowReset: true, crystalValue: 1108800000, erionVestiges: 120, image: './images/bosses/baldrix.png' },

  // 尤比太
  { id: 'youpiter_normal', name: '(普)尤比太', groupKey: 'youpiter', maxPartySize: 3, difficulty: 'normal', allowReset: false, crystalValue: 789600000, erionVestiges: 45, image: './images/bosses/youpiter.png' },
  { id: 'youpiter_hard', name: '(困)尤比太', groupKey: 'youpiter', maxPartySize: 3, difficulty: 'hard', allowReset: false, crystalValue: 1941520000, erionVestiges: 600, image: './images/bosses/youpiter.png' },

  // 瑪麗西亞
  { id: 'maricia_normal', name: '(普)瑪麗西亞', groupKey: 'maricia', maxPartySize: 3, difficulty: 'normal', allowReset: true, crystalValue: 150000000, erionVestiges: 0, image: './images/bosses/maricia.png' },

  // ── 賽季制 BOSS (不計入每週 12 隻上限) ──
  // 凱伊
  { id: 'kain_normal', name: '(普)凱伊', groupKey: 'kain', maxPartySize: 1, difficulty: 'normal', allowReset: false, crystalValue: 0, erionVestiges: 0, image: './images/bosses/kain.png', isSeasonal: true, excludeFromWeeklyLimit: true, seasonBadge: 'S3' },
  { id: 'kain_hard', name: '(困)凱伊', groupKey: 'kain', maxPartySize: 1, difficulty: 'hard', allowReset: false, crystalValue: 0, erionVestiges: 0, image: './images/bosses/kain.png', isSeasonal: true, excludeFromWeeklyLimit: true, seasonBadge: 'S3' },

  // 梅琳
  { id: 'meilin_normal', name: '(普)梅琳', groupKey: 'meilin', maxPartySize: 1, difficulty: 'normal', allowReset: false, crystalValue: 0, erionVestiges: 0, image: './images/bosses/meilin.png', isSeasonal: true, excludeFromWeeklyLimit: true, seasonBadge: 'S4' },
  { id: 'meilin_hard', name: '(困)梅琳', groupKey: 'meilin', maxPartySize: 1, difficulty: 'hard', allowReset: false, crystalValue: 0, erionVestiges: 0, image: './images/bosses/meilin.png', isSeasonal: true, excludeFromWeeklyLimit: true, seasonBadge: 'S4' }
];

export const BOSS_MAP = new Map<string, Boss>(BOSSES.map((b) => [b.id, b]));

export function getBoss(id: string): Boss | undefined {
  return BOSS_MAP.get(id);
}

export const BOSS_GROUPS: BossGroup[] = Array.from(
  BOSSES.reduce((acc, boss) => {
    const key = boss.groupKey;
    if (!acc.has(key)) {
      acc.set(key, {
        groupKey: key,
        displayName: getBossCleanName(boss.name),
        bosses: [],
      });
    }
    acc.get(key)!.bosses.push(boss);
    return acc;
  }, new Map<string, BossGroup>()).values()
);

export function getBossGroup(groupKeyOrBossId: string): BossGroup | undefined {
  const cleanKey = getBossGroupKey(groupKeyOrBossId);
  return BOSS_GROUPS.find((g) => g.groupKey === cleanKey);
}

export function getBossGroupName(groupKeyOrBossId: string): string {
  const group = getBossGroup(groupKeyOrBossId);
  if (group) return group.displayName;
  const boss = getBoss(groupKeyOrBossId);
  if (boss) return getBossCleanName(boss.name);
  return groupKeyOrBossId;
}

export function getBossGroupImage(groupKeyOrBossId: string): string | undefined {
  const group = getBossGroup(groupKeyOrBossId);
  if (group && group.bosses[0]) return group.bosses[0].image;
  const boss = getBoss(groupKeyOrBossId);
  if (boss) return boss.image;
  return undefined;
}

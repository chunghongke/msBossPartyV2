import { useRef, MouseEvent } from 'react';
import { Boss, Difficulty } from '@/types/boss';
import { getBossCleanName } from '@/data/bosses';
import { WeeklyRecord, Team } from '@/types/party';
import { useStore } from '@/store';
import { cn } from '@/utils/cn';
import { getEffectiveClearTime } from '@/utils/teamFilter';
import { Users, Clock, Sparkles, MoreVertical, Timer } from 'lucide-react';

interface BossCellProps {
  boss: Boss;
  entryIndex: number;
  charId: string;
  record?: WeeklyRecord;
  team?: Team | null;
  guestList?: Array<{ id: string; name: string }>;
  canManage?: boolean;
  onToggleStatus: (
    recordKey: string,
    onRequireShardModal?: (recordKey: string, boss: Boss, team: Team | null, pendingComplete?: boolean) => void
  ) => void;
  onOpenPartyModal: (charId: string, bossId: string, entryIndex: number) => void;
  onOpenShardModal?: (recordKey: string, boss: Boss, team: Team | null) => void;
  onOpenClearTimeModal?: (recordKey: string, boss: Boss, initialTime?: number | null, characterName?: string) => void;
  onShowScheduleInfo?: (team: Team) => void;
}

const BOSS_EN_NAMES: Record<string, string> = {
  lotus: 'Lotus',
  damien: 'Damien',
  lucid: 'Lucid',
  will: 'Will',
  guardian_angel_slime: 'Slime',
  verus_hilla: 'Hilla',
  dunkel: 'Dunkel',
  gloom: 'Gloom',
  black_mage: 'Black Mage',
  seren: 'Seren',
  kalos: 'Kalos',
  kaling: 'Kaling',
  first_adversary: 'Adversary',
  radiant_star: 'Radiant',
  bellona: 'Bellona',
  limbo: 'Limbo',
  baldrix: 'Baldrix',
  youpiter: 'Youpiter',
  maricia: 'Maricia',
  kain: 'Kain',
  meilin: 'Meilin'
};

export function BossCell({
  boss,
  entryIndex,
  charId,
  record,
  team,
  guestList = [],
  canManage = true,
  onToggleStatus,
  onOpenPartyModal,
  onOpenShardModal,
  onOpenClearTimeModal,
  onShowScheduleInfo,
}: BossCellProps) {
  const { getCharName, store } = useStore();
  const recordKey = `rec_${charId}_${boss.id}_${entryIndex}`;
  const isCompleted = Boolean(record?.isCompleted);
  const effectiveClearTime = getEffectiveClearTime(recordKey, charId, boss.id, entryIndex, store);

  // 解析隊伍成員與有效人數
  const rawMembers = team ? team.memberTargets || (team.memberCharIds || []).map((id) => ({ charId: id, entryIndex })) : [];
  const validMembers = rawMembers.filter((m: any) => {
    if (!m.charId.startsWith('guest_')) return true;
    return guestList.some((g) => g.id === m.charId);
  });
  const teamSize = validMembers.length > 0 ? validMembers.length : (rawMembers.length > 0 ? rawMembers.length : 1);
  const isMultiParty = teamSize > 1;

  // 排除當前角色自己，取得其他隊友名冊 (完整呈現)
  const otherTeammates = validMembers.filter(
    (m: any) => !(m.charId === charId && m.entryIndex === entryIndex)
  );

  const teammatesDisplayText = otherTeammates
    .map((m: any) => {
      const name = getCharName(m.charId);
      return m.entryIndex === 2 ? `${name}(2刷)` : name;
    })
    .join('、');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPressTriggered = useRef(false);

  const handleTouchStart = () => {
    if (!canManage) return;
    isLongPressTriggered.current = false;
    timerRef.current = setTimeout(() => {
      isLongPressTriggered.current = true;
      onOpenPartyModal(charId, boss.id, entryIndex);
    }, 500);
  };

  const handleTouchEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClick = () => {
    if (isLongPressTriggered.current) {
      isLongPressTriggered.current = false;
      return;
    }
    if (!canManage) return;
    onToggleStatus(recordKey, onOpenShardModal);
  };

  const handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    if (!canManage) return;
    onOpenPartyModal(charId, boss.id, entryIndex);
  };

  const scheduleText = (() => {
    if (!team?.schedule) return null;
    const s = team.schedule.tempOverride || team.schedule.recurring;
    if (!s) return null;
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    const timeVal = s.timeStr || (s as any).time || '';
    if (!timeVal) return null;
    return `週${days[s.dayOfWeek]} ${timeVal}`;
  })();

  const cleanZhName = getBossCleanName(boss.name);
  const enName = BOSS_EN_NAMES[boss.groupKey] || cleanZhName;
  const maxPartySize = boss.maxPartySize || 1;
  const totalShards = boss.erionVestiges || 0;
  const isQuantityMode = record?.shardMode === 'quantity';

  // 難度火漆印章樣式
    const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case 'extreme':
        return (
          <span className="px-2 py-0.5 rounded-md bg-[#380E13] text-[#FF5722] font-fredoka font-black text-[10px] uppercase tracking-wider border-1.5 border-[#FF3358] shadow-[0_0_8px_rgba(255,51,88,0.8)]">
            Extreme
          </span>
        );
      case 'hard':
        return (
          <span className="px-2 py-0.5 rounded-md bg-[#2D2117] text-[#FFE3B3] font-fredoka font-black text-[10px] uppercase tracking-wider border-1.5 border-[#C5A070] shadow-[0_0_6px_rgba(245,158,11,0.6)]">
            Hard
          </span>
        );
      case 'normal':
        return (
          <span className="px-2 py-0.5 rounded-md bg-[#1D3D5E] text-white font-fredoka font-black text-[10px] uppercase tracking-wider border-1.5 border-white shadow-[0_0_8px_rgba(56,189,248,0.8)]">
            Normal
          </span>
        );
      case 'easy':
        return (
          <span className="px-2 py-0.5 rounded-md bg-[#35393E] text-white font-fredoka font-black text-[10px] uppercase tracking-wider border-1.5 border-white shadow-[0_0_6px_rgba(255,255,255,0.6)]">
            Easy
          </span>
        );
    }
  };

  // 艾里溫碎片標籤文字與是否未設定判斷
  const isShardUnset =
    isMultiParty &&
    (record?.shardShares === null || record?.shardShares === undefined) &&
    (record?.shardQuantity === null || record?.shardQuantity === undefined);

  const shardTagText = (() => {
    if (!boss.erionVestiges) return '';
    if (!isMultiParty) {
      return isQuantityMode ? `${totalShards}顆 (全拿)` : `${maxPartySize}/${maxPartySize}份 (全拿)`;
    }
    if (isQuantityMode) {
      const hasChosen = record?.shardQuantity !== null && record?.shardQuantity !== undefined;
      return hasChosen ? `${record.shardQuantity}顆` : `?/${totalShards}顆`;
    }
    const hasChosen = record?.shardShares !== null && record?.shardShares !== undefined;
    return hasChosen ? `${record.shardShares}/${maxPartySize}份` : `?/${maxPartySize}份`;
  })();

  return (
    <div
      id={`boss-cell-${charId}-${boss.id}-${entryIndex}`}
      onClick={canManage ? handleClick : undefined}
      onContextMenu={canManage ? handleContextMenu : undefined}
      onTouchStart={canManage ? handleTouchStart : undefined}
      onTouchEnd={canManage ? handleTouchEnd : undefined}
      onTouchMove={canManage ? handleTouchEnd : undefined}
      className={cn(
        'group relative flex flex-col justify-between rounded-2xl border-2.5 select-none overflow-hidden transition-all duration-200',
        canManage ? 'cursor-pointer' : 'cursor-default',
        isCompleted
          ? 'bg-[#F4ECE1] dark:bg-slate-900 border-slate-400 dark:border-slate-600 shadow-md opacity-90 hover:opacity-100'
          : canManage
          ? 'bg-[#FFFDF9] dark:bg-slate-800 border-amber-500 dark:border-amber-400 shadow-[0_4px_16px_rgba(245,158,11,0.28)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.6)] ring-1.5 ring-amber-400/40 hover:border-amber-300 hover:shadow-[0_6px_22px_rgba(245,158,11,0.4)] active:translate-y-[1px]'
          : 'bg-[#FFFDF9] dark:bg-slate-800 border-slate-300 dark:border-slate-700 shadow-xs'
      )}
    >
      {/* 上半部：BOSS 圖片滿版區 (Full-cover Image Area) */}
      <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-gradient-to-b from-slate-800 to-slate-950 flex items-center justify-center">
        {/* 背景立繪圖片 */}
        <img
          src={boss.image}
          alt={boss.name}
          loading="lazy"
          className={cn(
            'w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300',
            isCompleted ? 'grayscale contrast-90 brightness-75' : 'brightness-110 contrast-105 saturate-105'
          )}
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />

        {/* 漸層陰影遮罩：調亮遮罩，保持頂部文字清晰同時突顯立繪明亮度 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35 pointer-events-none" />

        {/* 頂部左側：BOSS 名稱 (英文/中文) ＋ 賽季銀色膠囊徽章 ＋ 每月星空金紫徽章 */}
        <div className="absolute top-2 left-2.5 z-10 flex items-center gap-1.5 pointer-events-none">
          {boss.isMonthly && (
            <span
              className={cn(
                'px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 via-purple-600 to-indigo-700 text-white font-black text-[9px] uppercase tracking-wider shadow-[0_1px_4px_rgba(0,0,0,0.35)] border border-amber-300/60 shrink-0',
                isCompleted && 'opacity-60 grayscale'
              )}
            >
              每月
            </span>
          )}
          {boss.isSeasonal && (
            <span
              className={cn(
                'px-2 py-0.5 rounded-full bg-gradient-to-r from-[#E2E6F0] via-[#C8D0E7] to-[#A8B4D6] text-[#373F60] font-black text-[9px] uppercase tracking-wider shadow-[0_1px_4px_rgba(0,0,0,0.35)] border border-white/80 shrink-0',
                isCompleted && 'opacity-60 grayscale'
              )}
            >
              {boss.seasonBadge || 'SEASON'}
            </span>
          )}
          <span
            className={cn(
              'font-fredoka font-black text-sm sm:text-base tracking-wide transition-colors',
              isCompleted
                ? 'text-stone-300/85 dark:text-slate-400 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]'
                : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
            )}
          >
            {enName}
          </span>
          <span
            className={cn(
              'text-[11px] font-bold transition-colors',
              isCompleted
                ? 'text-stone-400 dark:text-slate-500 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
                : 'text-amber-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]'
            )}
          >
            {cleanZhName}
          </span>
        </div>

        {/* 頂部右側：難度標籤與 2 刷印章 */}
        <div
          className={cn(
            'absolute top-2 right-2 z-10 flex items-center gap-1 pointer-events-none transition-all',
            isCompleted && 'opacity-65 grayscale'
          )}
        >
          {entryIndex === 2 && (
            <span className="px-1.5 py-0.5 rounded-md bg-purple-700 text-white font-black text-[10px] border border-purple-400 shadow-sm">
              🎟️ 2刷
            </span>
          )}
          {getDifficultyBadge(boss.difficulty)}
        </div>

        {/* 圖片底部左側：多人團隊友名稱半透明懸浮帶 (Teammates Floating Overlay) */}
        {isMultiParty && teammatesDisplayText && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (canManage) onOpenPartyModal(charId, boss.id, entryIndex);
            }}
            className={cn(
              'absolute bottom-1.5 left-2 z-10 max-w-[85%] px-2 py-0.5 rounded-lg backdrop-blur-xs text-[11px] font-bold shadow-md flex items-center gap-1.5 truncate transition-all cursor-pointer',
              isCompleted
                ? 'bg-black/65 border border-slate-600/70 text-slate-300 hover:bg-black/80 hover:border-slate-500'
                : 'bg-black/80 border border-amber-400/50 text-white hover:bg-black/95 hover:border-amber-300'
            )}
            title={`隊伍成員：${validMembers.map((m: any) => getCharName(m.charId) + (m.entryIndex === 2 ? '(2刷)' : '')).join('、')} (點擊開啟組隊設定)`}
          >
            <Users className={cn('w-3 h-3 shrink-0', isCompleted ? 'text-slate-400' : 'text-amber-400')} />
            <span className={cn('truncate font-black', isCompleted ? 'text-slate-300' : 'text-amber-200')}>
              {teammatesDisplayText}
            </span>
          </div>
        )}

        
      </div>

      {/* 下半部：底部資訊列 (Bottom Info Strip) */}
      <div className="px-2.5 py-1.5 bg-[#F6ECD5] dark:bg-slate-900/90 border-t-2 border-kerning-stroke flex items-center justify-between gap-1.5 text-xs">
        {/* 左側：隊友身分/人數緞帶徽章 + 艾里溫碎片 */}
        <div className="flex items-center gap-1.5 min-w-0 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (canManage) onOpenPartyModal(charId, boss.id, entryIndex);
            }}
            className={cn(
              'px-2 py-0.5 rounded-lg text-xs font-bold border shadow-2xs flex items-center gap-1 transition-all shrink-0 whitespace-nowrap',
              canManage ? 'cursor-pointer' : 'cursor-default',
              isCompleted
                ? isMultiParty
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-400'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                : isMultiParty
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 border-amber-600 hover:brightness-105'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-400'
            )}
            title={canManage ? '點擊設定組隊成員' : '組隊成員 (唯讀)'}
          >
            <Users className="w-3 h-3 shrink-0" />
            <span className="shrink-0 whitespace-nowrap">{isMultiParty ? `${teamSize} 人團` : '單人'}</span>
          </button>

          {boss.erionVestiges > 0 && onOpenShardModal && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (canManage && isMultiParty) {
                  onOpenShardModal(recordKey, boss, team || null);
                }
              }}
              className={cn(
                'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-black border transition-all',
                isMultiParty
                  ? isShardUnset
                    ? canManage
                      ? 'bg-amber-500/20 hover:bg-amber-500/35 text-amber-900 dark:text-amber-200 border-amber-500/60 animate-pulse cursor-pointer'
                      : 'bg-amber-500/10 text-amber-900/60 dark:text-amber-200/60 border-amber-500/30 cursor-default'
                    : canManage
                      ? 'bg-[#FFF8E7] dark:bg-slate-800 hover:bg-amber-100 text-amber-800 dark:text-amber-300 border-[#D4B982] dark:border-slate-700 cursor-pointer shadow-2xs'
                      : 'bg-[#FFF8E7] dark:bg-slate-800 text-amber-800/70 dark:text-amber-300/70 border-[#D4B982]/60 dark:border-slate-700 cursor-default shadow-none'
                  : 'bg-black/5 dark:bg-slate-800 text-stone-600 dark:text-slate-400 border-slate-300 dark:border-slate-700 cursor-default'
              )}
              title={
                isMultiParty
                  ? isShardUnset
                    ? canManage
                      ? '⚠️ 尚未設定艾里溫碎片分配，點擊立即設定'
                      : '尚未設定艾里溫碎片分配 (唯讀)'
                    : canManage
                      ? '點擊設定隊員艾里溫碎片分配'
                      : '隊員艾里溫碎片分配 (唯讀)'
                  : '單人隊伍自動全拿碎片'
              }
            >
              <Sparkles className={cn('w-2.5 h-2.5', isShardUnset ? 'text-amber-600' : 'text-amber-500')} />
              <span>{shardTagText}</span>
            </button>
          )}
        </div>

        {/* 右側：攻略時間 memo + 出團時間排程膠囊 + 齒輪選單 */}
        <div className="flex items-center gap-1 shrink-0">
          {onOpenClearTimeModal && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (canManage) {
                  onOpenClearTimeModal(recordKey, boss, effectiveClearTime ?? null, getCharName(charId));
                }
              }}
              className={cn(
                'px-2 py-0.5 rounded-md font-mono font-bold text-[11px] flex items-center gap-1 border transition-all',
                effectiveClearTime
                  ? 'bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-300 border-amber-400/60 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-700 cursor-pointer'
                  : canManage
                  ? 'bg-black/5 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-transparent hover:border-slate-300 text-[10px] cursor-pointer'
                  : 'bg-black/5 dark:bg-slate-800 text-slate-400/60 dark:text-slate-500 border-transparent text-[10px] cursor-default'
              )}
              title={
                effectiveClearTime
                  ? `攻略時間：${effectiveClearTime} 分鐘 (點擊修改)`
                  : canManage
                  ? '點擊設定攻略時間 memo'
                  : '未設定攻略時間 (唯讀)'
              }
            >
              <Timer className={cn('w-3 h-3', effectiveClearTime ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400')} />
              <span>{effectiveClearTime ? `${effectiveClearTime}分` : (canManage ? '攻略時間' : '未設定')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              // 若已有排程資訊則開啟排程詳情，若尚未設定時間且有管理權限則直接開啟組隊視窗進行設定
              if (scheduleText && team?.schedule && onShowScheduleInfo) {
                onShowScheduleInfo(team);
              } else if (canManage) {
                onOpenPartyModal(charId, boss.id, entryIndex);
              }
            }}
            className={cn(
              'px-2 py-0.5 rounded-md font-mono font-bold text-[11px] flex items-center gap-1 border transition-all',
              scheduleText
                ? 'bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border-purple-400/50 shadow-xs hover:bg-purple-50 dark:hover:bg-slate-700 cursor-pointer'
                : canManage
                ? 'bg-black/5 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 border-transparent hover:border-slate-300 text-[10px] cursor-pointer'
                : 'bg-black/5 dark:bg-slate-800 text-slate-400/60 dark:text-slate-500 border-transparent text-[10px] cursor-default'
            )}
            title={
              scheduleText
                ? `出團排程：${scheduleText} (點擊查看詳情)`
                : canManage
                ? '點擊設定出團時間與組隊'
                : '未排定出團時間 (唯讀)'
            }
          >
            <Clock className={cn('w-3 h-3', scheduleText ? 'text-purple-500' : 'text-slate-400')} />
            <span>{scheduleText || (canManage ? '設定時間' : '未排定')}</span>
          </button>

          {canManage && (
            <button
              type="button"
              aria-label="組隊與排程設定"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPartyModal(charId, boss.id, entryIndex);
              }}
              className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-black/10 transition-colors"
              title="開啟隊伍設定"
            >
              <MoreVertical className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

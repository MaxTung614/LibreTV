import OpenCC from 'opencc-js/t2cn';

/**
 * 搜索关键词繁→简转换。
 * 采集站片名以简体为主，繁体用户输入的关键词需先转简体才能命中；
 * 用 tw→cn（台湾繁体→大陆简体，含字形转换，不做词汇替换，避免改掉片名用词）。
 * 英文/数字/简体输入转换后不变，可无条件调用。
 */
const twToCn = OpenCC.Converter({ from: 'tw', to: 'cn' });

export function toSimplifiedQuery(wd: string): string {
  try {
    return twToCn(wd);
  } catch {
    return wd;
  }
}

import { describe, expect, it } from 'vitest';
import { toSimplifiedQuery } from './query-convert';
import { filterRelevantResults, parseSearchList } from './cms-parser';

describe('toSimplifiedQuery', () => {
  it('繁体转简体', () => {
    expect(toSimplifiedQuery('復仇者聯盟')).toBe('复仇者联盟');
    expect(toSimplifiedQuery('慶餘年第二季')).toBe('庆余年第二季');
    expect(toSimplifiedQuery('與鳳行')).toBe('与凤行');
  });
  it('简体与英文不变', () => {
    expect(toSimplifiedQuery('庆余年')).toBe('庆余年');
    expect(toSimplifiedQuery('Avengers: Endgame')).toBe('Avengers: Endgame');
  });
});

describe('英文别名匹配', () => {
  it('vod_en 命中英文查询', () => {
    const list = parseSearchList(
      { list: [{ vod_id: 1, vod_name: '复仇者联盟4：终局之战', vod_en: 'Avengers: Endgame' }] },
      { key: 'a', name: 'A', url: 'https://example.com/api.php/provide/vod' }
    );
    expect(filterRelevantResults(list, 'Avengers Endgame')).toHaveLength(1);
    expect(filterRelevantResults(list, '复仇者联盟')).toHaveLength(1);
    expect(filterRelevantResults(list, 'Spider-Man')).toHaveLength(0);
  });
});

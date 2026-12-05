/** @param {string} entry Path relative to the members collection. */
export function memberIdFromPath(entry) {
  return entry.replace(/\.md$/, '').toLowerCase();
}

/** @template {{id: string}} T
 * @param {T[]} members
 * @returns {Map<string, T>}
 */
export function indexMembers(members) {
  const index = new Map();
  for (const member of members) {
    const id = member.id;
    if (index.has(id)) throw new Error(`members/${member.id}: 구성원 ID "${id}"이(가) 중복됩니다.`);
    index.set(id, member);
  }
  return index;
}

/** @template T
 * @param {unknown} ids
 * @param {Map<string, T>} index
 * @param {string} source
 * @returns {T[]}
 */
export function resolveParticipants(ids, index, source) {
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new Error(`${source}: members에는 참여자 ID가 한 개 이상 필요합니다.`);
  }
  const seen = new Set();
  return ids.map((value) => {
    const id = typeof value === 'string' ? value.trim() : '';
    if (!id || !index.has(id)) throw new Error(`${source}: 등록되지 않은 참여자 ${JSON.stringify(value)}입니다.`);
    if (seen.has(id)) throw new Error(`${source}: 참여자 "${id}"이(가) 중복됩니다.`);
    seen.add(id);
    return /** @type {T} */ (index.get(id));
  });
}

/** @template {{collection: string, participants: {id: string}[]}} T
 * @param {T[]} activities
 * @param {string} memberId
 */
export function activitiesForMember(activities, memberId) {
  const own = activities.filter((activity) => activity.participants.some(({id}) => id === memberId));
  return {
    research: own.filter(({collection}) => collection === 'research'),
    projects: own.filter(({collection}) => collection === 'projects'),
  };
}

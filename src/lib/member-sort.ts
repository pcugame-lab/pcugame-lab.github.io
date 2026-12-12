export type MemberLevel = "leadership" | "member";

export interface MemberPosition {
  year: number;
  /** 교수님들의 경우에는 가나다순이 아닌 정렬이 필요할 수 있음, 추후 비슷한 상황에 재사용 */
  order?: number;
  role: string;
  level: MemberLevel;
}

export interface SortableMember {
  id?: string;
  data: {
    name: string;
    nameEn: string;
    positions: readonly MemberPosition[];
  };
}

export interface PositionedMember {
  member: SortableMember;
  position: MemberPosition;
}

export interface RolePriority {
  key: string;
  aliases: readonly string[];
}

export interface MemberSortPolicy {
  locales: string | readonly string[];
  rolePriorities: readonly RolePriority[];
  getName: (member: SortableMember) => string;
  getFallbackName: (member: SortableMember) => string;
}

/**
 * 표시 언어나 직책명이 늘어나면 이 정책만 확장하면 된다.
 * 직책 우선순위가 같으면 해당 연도에 지정한 순번을 먼저 적용하고 이름순으로 정렬한다.
 */
export const defaultMemberSortPolicy = {
  locales: ["ko-KR", "en"],
  rolePriorities: [
    { key: "principal-investigator", aliases: ["Principal Investigator & Professor"] },
    {
      key: "director",
      aliases: ["연구실장", "Lab Director", "Lab Manager", "Director"],
    },
    {
      key: "deputy-director",
      aliases: [
        "부연구실장",
        "Deputy Lab Director",
        "Vice Lab Director",
        "Associate Lab Director",
      ],
    },
  ],
  getName: (member) => member.data.name,
  getFallbackName: (member) => member.data.nameEn,
} as const satisfies MemberSortPolicy;

const normalizeRole = (role: string) =>
  role.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase();

function getLocales(locales: MemberSortPolicy["locales"]) {
  return typeof locales === "string" ? locales : [...locales];
}

export function createPositionedMemberComparator(
  policy: MemberSortPolicy = defaultMemberSortPolicy,
) {
  const collator = new Intl.Collator(getLocales(policy.locales), {
    usage: "sort",
    sensitivity: "base",
    numeric: true,
    ignorePunctuation: true,
  });
  const roleRanks = new Map<string, number>();

  policy.rolePriorities.forEach(({ aliases }, rank) => {
    aliases.forEach((alias) => roleRanks.set(normalizeRole(alias), rank));
  });

  const getRoleRank = ({ role, level }: MemberPosition) => {
    const explicitRank = roleRanks.get(normalizeRole(role));

    if (explicitRank !== undefined) return explicitRank;
    if (level === "leadership") return policy.rolePriorities.length;
    return policy.rolePriorities.length + 1;
  };

  return (a: PositionedMember, b: PositionedMember) => {
    const roleComparison = getRoleRank(a.position) - getRoleRank(b.position);
    if (roleComparison !== 0) return roleComparison;

    const aOrder = a.position.order ?? Infinity;
    const bOrder = b.position.order ?? Infinity;
    if (aOrder !== bOrder) return aOrder - bOrder;

    const nameComparison = collator.compare(
      policy.getName(a.member),
      policy.getName(b.member),
    );
    if (nameComparison !== 0) return nameComparison;

    const fallbackNameComparison = collator.compare(
      policy.getFallbackName(a.member),
      policy.getFallbackName(b.member),
    );
    if (fallbackNameComparison !== 0) return fallbackNameComparison;

    return collator.compare(a.member.id ?? "", b.member.id ?? "");
  };
}

export function getLatestMemberPosition<T extends MemberPosition>(member: {
  data: { name: string; positions: readonly T[] };
}): T {
  const [firstPosition, ...remainingPositions] = member.data.positions;

  if (!firstPosition) {
    throw new Error(`${member.data.name} 구성원에게 직책 이력이 필요합니다.`);
  }

  return remainingPositions.reduce(
    (latest, position) =>
      position.year > latest.year ? position : latest,
    firstPosition,
  );
}

export function sortPositionedMembers<T extends PositionedMember>(
  members: readonly T[],
  policy: MemberSortPolicy = defaultMemberSortPolicy,
) {
  const compare = createPositionedMemberComparator(policy);
  return [...members].sort(compare);
}

export function sortMembers<T extends SortableMember>(
  members: readonly T[],
  policy: MemberSortPolicy = defaultMemberSortPolicy,
) {
  const positionedMembers = members.map((member) => ({
    member,
    position: getLatestMemberPosition(member),
  }));
  const compare = createPositionedMemberComparator(policy);

  return positionedMembers.sort(compare).map(({ member }) => member);
}

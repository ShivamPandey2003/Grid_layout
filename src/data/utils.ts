export interface Session {
  id: number;
  title: string;
  category: string;
  location: string;
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  date: string;
}

export type Placeholder = {};

export type TimelineGroup = (Session | Placeholder)[];

export interface TimelineOutput {
  [groupIndex: number]: TimelineGroup;
}

function isSession(item: Session | Placeholder): item is Session {
  return "start" in item && "end" in item;
}

const toMin = (t: string): number => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

function groupByTime(events: Session[]): Record<number, Session[]> {
  const groups: Record<number, Session[]> = {};

  events.forEach((ev) => {
    const hour = parseInt(ev.start.split(":")[0], 10) - 9; // 9 AM = group 0
    if (!groups[hour]) groups[hour] = [];
    groups[hour].push(ev);
  });

  return groups;
}

function alignGroup(events: Session[], nextEvents: (Session | Placeholder)[]): TimelineGroup {
  const end = nextEvents.filter(isSession).reduce((max, ev) => {
    return toMin(ev.end) > toMin(max.end) ? ev : max;
  });
  //   console.log(nextEvents);
  //   console.log(nextEvents.indexOf(end));
  const result: TimelineGroup = [];

  console.log(nextEvents.indexOf(end))

  events.forEach((ev, index) => {
    const startMin = toMin(ev.start);

    if (index === nextEvents.indexOf(end) && startMin < toMin(end.end)) {
      result.push({});
    }

    result.push(ev);
  });

  return result;
}

export function buildTimeline(events: Session[]): TimelineOutput {
  const groups = groupByTime(events);
  const output: TimelineOutput = {};

  const maxIndex = Math.max(...Object.keys(groups).map(Number));

  for (let i = 0; i <= maxIndex; i++) {
    const current =
      groups[i].sort((a, b) => {
        const minA = Number(a.start.split(":")[1]);
        const minB = Number(b.start.split(":")[1]);
        return minA - minB;
      }) || [];

    if (i === 0) {
      output[i] = groups[i].sort((a, b) => {
        const minA = Number(a.start.split(":")[1]);
        const minB = Number(b.start.split(":")[1]);
        return minA - minB;
      });
    } // pass next hour too
    else {
        const next = output[i - 1] || [];
      output[i] = alignGroup(current, next);
    }
  }

  return output;
}

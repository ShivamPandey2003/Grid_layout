import clsx from "clsx";
import SessionCard from "./SessionCard";
import { buildTimeline, type Placeholder, type Session } from "../data/utils";

export default function TimelineGrid({ sessions }: { sessions: any[] }) {
  const timeSlots = Array.from({ length: 12 }, (_, i) => {
    const hour = i + 9;
    return {
      display: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? "PM" : "AM"}`,
      startHour: hour,
      endHour: hour + 1,
      timeRange: `${hour}:00 - ${hour + 1}:00`,
    };
  });

  const Data = buildTimeline(sessions);

  function isSession(item: Session | Placeholder): item is Session {
    return "start" in item;
  }

  const filtered = timeSlots.filter((slot) =>
    sessions.some((event) => {
      const eventHour = parseInt(event.start.split(":")[0], 10);
      return eventHour === slot.startHour;
    })
  );

  return (
    <div>
      {filtered.map((t, index) => {
        const group = Data[index as keyof typeof Data] || [];
        return (
          <div key={t.display} className="flex h-[170px]">
            <div className="w-32 border-r border-gray-200">{t.display}</div>
            <div className="flex-1 relative border-t border-gray-200">
              {group.slice(0, 4).map((s, i) => {
                console.log(index,s)
                if (!isSession(s)) {
                  return null;
                }
                const TOP_MARGIN = roundMinutes(Number(roundTime(s.start).split(":")[1])) 
                return (
                  <div
                    key={i}
                    className={clsx(
                      "absolute right-0 w-[250px] z-50",
                      i === 0 ? "left-1" : i === 1? `left-2/7`:i===2?'left-4/7':"left-6/7"
                    )}
                    style={{
                      top: TOP_MARGIN=== 0?"10px":TOP_MARGIN === 15?"40px":TOP_MARGIN === 30?"70px":"100px",
                      height: `${getDurationHeight(s.start, s.end)}px`,
                    }}
                  >
                    <SessionCard
                      session={s}
                      className={`h-full max-h-[${getDurationHeight(
                        s.start,
                        s.end
                      )}px] py-1 px-2`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function timeToMinutes(t: any) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function getDurationHeight(start: any, end: any) {
  return (timeToMinutes(end) - timeToMinutes(start)) * 2.5;
}

function roundMinutes(min: number): number {
  if (min < 5) return 0;          // 00
  if (min < 20) return 15;        // 05–19 → 15
  if (min < 35) return 30;        // 20–34 → 30
  if (min < 50) return 45;        // 35–49 → 45
  return 0;                      // 50–59 → 60
}

function roundTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const rounded = roundMinutes(m);

  if (rounded === 60) {
    return `${String(h + 1).padStart(2, "0")}:00`;
  }

  return `${String(h).padStart(2, "0")}:${String(rounded).padStart(2, "0")}`;
}
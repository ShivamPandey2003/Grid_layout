import { useState } from "react";
import { SESSIONS } from "./data/session";
import DateTabs from "./component/DateTabs";
import CategoryFilter from "./component/CategoryFilter";
import TimelineGrid from "./component/TimelineGrid";

export default function App() {
  const dates = [{ key: "2026-04-04", label: "Thu Apr 04" }];

  const [activeDate, setActiveDate] = useState("2026-04-04");
  const [filter, setFilter] = useState<string | null>(null);

  const filteredSessions = SESSIONS.filter(
    (s) => s.date === activeDate && (filter ? s.category === filter : true)
  );

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Conference Programme</h1>

      <DateTabs dates={dates} active={activeDate} onChange={setActiveDate} />

      <CategoryFilter selected={filter} onChange={(e) => setFilter(e)} />

      <TimelineGrid sessions={filteredSessions} />
    </div>
  );
}

import { MapPin, Bell, Calendar } from "lucide-react";
import { CATEGORY_COLORS } from "../data/session";
import clsx from "clsx";

export default function SessionCard({
  session,
  className,
}: {
  session: any;
  className?: string;
}) {
  const color =
    CATEGORY_COLORS[session.category as keyof typeof CATEGORY_COLORS];

  return (
    <div
      className={clsx(
        "rounded-xl border shadow-sm text-sm",
        color,
        className
      )}
    >
      <div className="flex flex-col">
        <h3 className="font-medium text-gray-800 mb-1">{session.title}</h3>

        {session.location && (
          <div className="flex items-center gap-1 text-gray-500 text-xs mb-1">
            <MapPin size={14} /> {session.location}
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs text-gray-600">
        <span className="text-xs text-gray-500">{session.category}</span>
        <span>
          {session.start} - {session.end}
        </span>
        <div className="flex gap-2">
          <Bell size={14} />
          <Calendar size={14} />
        </div>
      </div>
    </div>
  );
}

"use client";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  setHours,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { useMemo, useState } from "react";

import { type Importance } from "~/lib/validators/events";
import { type EventItem } from "./types";

type Props = {
  events: EventItem[];
  onDayClick: (date: Date) => void;
  onEventClick: (event: EventItem) => void;
};

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MAX_VISIBLE_EVENTS = 3;

const EVENT_COLORS: Record<Importance, { bgcolor: string; color: string }> = {
  NORMAL: { bgcolor: "grey.200", color: "text.primary" },
  IMPORTANT: { bgcolor: "warning.main", color: "warning.contrastText" },
  CRITICAL: { bgcolor: "error.main", color: "error.contrastText" },
};

const toDayKey = (date: Date) => format(date, "yyyy-MM-dd");

type DayPopover = {
  anchor: HTMLElement;
  day: Date;
  events: EventItem[];
};

function EventChip({
  event,
  onClick,
}: {
  event: EventItem;
  onClick: (event: EventItem) => void;
}) {
  return (
    <ButtonBase
      onClick={(e) => {
        e.stopPropagation();
        onClick(event);
      }}
      sx={{
        ...EVENT_COLORS[event.importance],
        display: "block",
        width: "100%",
        px: 0.75,
        py: 0.25,
        borderRadius: 1,
        fontSize: 12,
        lineHeight: 1.4,
        textAlign: "left",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {format(event.date, "HH:mm")} {event.title}
    </ButtonBase>
  );
}

export function EventCalendar({ events, onDayClick, onEventClick }: Props) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [dayPopover, setDayPopover] = useState<DayPopover | null>(null);

  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(month, { weekStartsOn: 1 }),
        end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
      }),
    [month],
  );

  const eventsByDay = useMemo(() => {
    const map = new Map<string, EventItem[]>();
    for (const event of events) {
      const key = toDayKey(event.date);
      const dayEvents = map.get(key) ?? [];
      dayEvents.push(event);
      map.set(key, dayEvents);
    }
    return map;
  }, [events]);

  return (
    <Paper variant="outlined" sx={{ overflow: "hidden" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", p: 1.5 }}>
        <IconButton
          aria-label="Previous month"
          onClick={() => setMonth((current) => subMonths(current, 1))}
        >
          <ChevronLeftIcon />
        </IconButton>
        <IconButton
          aria-label="Next month"
          onClick={() => setMonth((current) => addMonths(current, 1))}
        >
          <ChevronRightIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, fontWeight: 600 }}>
          {format(month, "MMMM yyyy")}
        </Typography>
        <Button
          size="small"
          variant="outlined"
          onClick={() => setMonth(startOfMonth(new Date()))}
        >
          Today
        </Button>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        {WEEK_DAYS.map((weekDay) => (
          <Typography
            key={weekDay}
            variant="caption"
            color="text.secondary"
            sx={{
              py: 1,
              textAlign: "center",
              fontWeight: 600,
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            {weekDay}
          </Typography>
        ))}

        {days.map((day, index) => {
          const dayEvents = eventsByDay.get(toDayKey(day)) ?? [];
          const hiddenCount = dayEvents.length - MAX_VISIBLE_EVENTS;
          const inMonth = isSameMonth(day, month);
          const today = isToday(day);

          return (
            <Box
              key={day.toISOString()}
              onClick={() => onDayClick(setHours(day, 9))}
              sx={{
                minHeight: { xs: 72, sm: 112 },
                p: 0.5,
                borderBottom: 1,
                borderRight: index % 7 === 6 ? 0 : 1,
                borderColor: "divider",
                bgcolor: inMonth ? "background.paper" : "grey.50",
                cursor: "pointer",
                overflow: "hidden",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  width: 26,
                  height: 26,
                  mb: 0.5,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  fontWeight: today ? 700 : 400,
                  bgcolor: today ? "primary.main" : "transparent",
                  color: today
                    ? "primary.contrastText"
                    : inMonth
                      ? "text.primary"
                      : "text.disabled",
                }}
              >
                {format(day, "d")}
              </Typography>

              <Stack spacing={0.5}>
                {dayEvents.slice(0, MAX_VISIBLE_EVENTS).map((event) => (
                  <EventChip
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                  />
                ))}
                {hiddenCount > 0 && (
                  <ButtonBase
                    onClick={(e) => {
                      e.stopPropagation();
                      setDayPopover({
                        anchor: e.currentTarget,
                        day,
                        events: dayEvents,
                      });
                    }}
                    sx={{
                      justifyContent: "flex-start",
                      px: 0.75,
                      borderRadius: 1,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    +{hiddenCount} more
                  </ButtonBase>
                )}
              </Stack>
            </Box>
          );
        })}
      </Box>

      <Popover
        open={dayPopover !== null}
        anchorEl={dayPopover?.anchor}
        onClose={() => setDayPopover(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {dayPopover && (
          <Box sx={{ p: 1.5, width: 240 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
              {format(dayPopover.day, "EEEE, d MMMM")}
            </Typography>
            <Stack spacing={0.5}>
              {dayPopover.events.map((event) => (
                <EventChip
                  key={event.id}
                  event={event}
                  onClick={(selected) => {
                    setDayPopover(null);
                    onEventClick(selected);
                  }}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Popover>
    </Paper>
  );
}

"use client";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { format } from "date-fns";

import { IMPORTANCE_META } from "~/lib/importance";
import { type EventItem } from "./types";

type Props = {
  events: EventItem[];
  onEdit: (event: EventItem) => void;
  onDelete: (event: EventItem) => void;
};

export function EventList({ events, onEdit, onDelete }: Props) {
  if (events.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: 6, textAlign: "center" }}>
        <Typography color="text.secondary">No events found</Typography>
      </Paper>
    );
  }

  return (
    <Stack spacing={1.5}>
      {events.map((event) => {
        const meta = IMPORTANCE_META[event.importance];

        return (
          <Paper
            key={event.id}
            variant="outlined"
            sx={{ p: 2, display: "flex", gap: 1, alignItems: "flex-start" }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mb: 0.5 }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }} noWrap>
                  {event.title}
                </Typography>
                <Chip size="small" label={meta.label} color={meta.color} />
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {format(event.date, "EEE, d MMM yyyy · HH:mm")}
              </Typography>
              {event.description && (
                <Typography
                  variant="body2"
                  sx={{ mt: 1, whiteSpace: "pre-wrap" }}
                >
                  {event.description}
                </Typography>
              )}
            </Box>
            <IconButton aria-label="Edit event" onClick={() => onEdit(event)}>
              <EditOutlinedIcon />
            </IconButton>
            <IconButton
              aria-label="Delete event"
              color="error"
              onClick={() => onDelete(event)}
            >
              <DeleteOutlinedIcon />
            </IconButton>
          </Paper>
        );
      })}
    </Stack>
  );
}

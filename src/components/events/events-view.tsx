"use client";

import AddIcon from "@mui/icons-material/Add";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import SearchIcon from "@mui/icons-material/Search";
import ViewListOutlinedIcon from "@mui/icons-material/ViewListOutlined";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";

import { useDebouncedValue } from "~/hooks/use-debounced-value";
import { IMPORTANCE_META } from "~/lib/importance";
import { IMPORTANCE_VALUES, type Importance } from "~/lib/validators/events";
import { api } from "~/trpc/react";
import { CreateEventDialog } from "./create-event-dialog";
import { DeleteEventDialog } from "./delete-event-dialog";
import { EditEventDialog } from "./edit-event-dialog";
import { EventCalendar } from "./event-calendar";
import { EventList } from "./event-list";
import { type EventItem } from "./types";

type CreateDialogState = { defaultDate?: Date } | null;
type View = "list" | "calendar";

export function EventsView() {
  const [view, setView] = useState<View>("list");
  const [search, setSearch] = useState("");
  const [importance, setImportance] = useState<Importance[]>([]);
  const [createDialog, setCreateDialog] = useState<CreateDialogState>(null);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);
  const [eventToDelete, setEventToDelete] = useState<EventItem | null>(null);

  const debouncedSearch = useDebouncedValue(search, 300);

  const {
    data: events = [],
    isLoading,
    isFetching,
    error,
  } = api.event.list.useQuery(
    { search: debouncedSearch, importance },
    { placeholderData: keepPreviousData },
  );

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { sm: "center" } }}
      >
        <TextField
          placeholder="Search events..."
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <ToggleButtonGroup
          size="small"
          value={importance}
          onChange={(_, value: Importance[]) => setImportance(value)}
          aria-label="Filter by importance"
        >
          {IMPORTANCE_VALUES.map((value) => (
            <ToggleButton key={value} value={value}>
              {IMPORTANCE_META[value].label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <ToggleButtonGroup
          size="small"
          exclusive
          value={view}
          onChange={(_, value: View | null) => {
            if (value) setView(value);
          }}
          aria-label="View"
        >
          <ToggleButton value="list" aria-label="List view">
            <ViewListOutlinedIcon fontSize="small" />
          </ToggleButton>
          <ToggleButton value="calendar" aria-label="Calendar view">
            <CalendarMonthOutlinedIcon fontSize="small" />
          </ToggleButton>
        </ToggleButtonGroup>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateDialog({})}
        >
          New event
        </Button>
      </Stack>

      {error && <Alert severity="error">{error.message}</Alert>}

      {isLoading ? (
        <Box sx={{ display: "grid", placeItems: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ opacity: isFetching ? 0.6 : 1, transition: "opacity 150ms" }}>
          {view === "list" ? (
            <EventList
              events={events}
              onEdit={setEventToEdit}
              onDelete={setEventToDelete}
            />
          ) : (
            <EventCalendar
              events={events}
              onDayClick={(date) => setCreateDialog({ defaultDate: date })}
              onEventClick={setEventToEdit}
            />
          )}
        </Box>
      )}

      {createDialog && (
        <CreateEventDialog
          defaultDate={createDialog.defaultDate}
          onClose={() => setCreateDialog(null)}
        />
      )}

      {eventToEdit && (
        <EditEventDialog
          event={eventToEdit}
          onClose={() => setEventToEdit(null)}
          onDelete={(event) => {
            setEventToEdit(null);
            setEventToDelete(event);
          }}
        />
      )}

      {eventToDelete && (
        <DeleteEventDialog
          event={eventToDelete}
          onClose={() => setEventToDelete(null)}
        />
      )}
    </Stack>
  );
}
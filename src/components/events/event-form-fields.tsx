"use client";

import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { format } from "date-fns";
import { Controller, type Control } from "react-hook-form";

import { IMPORTANCE_META } from "~/lib/importance";
import { IMPORTANCE_VALUES, type EventFormInput } from "~/lib/validators/events";

type Props = {
  control: Control<EventFormInput>;
};

const toInputValue = (date: Date) => format(date, "yyyy-MM-dd'T'HH:mm");

export function EventFormFields({ control }: Props) {
  return (
    <Stack spacing={2} sx={{ pt: 1 }}>
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            label="Title"
            autoFocus
            fullWidth
            {...field}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="date"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            label="Date & time"
            type="datetime-local"
            fullWidth
            value={field.value ? toInputValue(field.value) : ""}
            onChange={(e) =>
              field.onChange(
                e.target.value ? new Date(e.target.value) : undefined,
              )
            }
            onBlur={field.onBlur}
            inputRef={field.ref}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        )}
      />

      <Controller
        name="importance"
        control={control}
        render={({ field }) => (
          <TextField select label="Importance" fullWidth {...field}>
            {IMPORTANCE_VALUES.map((value) => (
              <MenuItem key={value} value={value}>
                {IMPORTANCE_META[value].label}
              </MenuItem>
            ))}
          </TextField>
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            label="Description"
            multiline
            minRows={3}
            fullWidth
            {...field}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
    </Stack>
  );
}

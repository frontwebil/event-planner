"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useForm } from "react-hook-form";

import { useNotify } from "~/components/providers/notification-provider";
import { eventFormSchema, type EventFormInput } from "~/lib/validators/events";
import { api } from "~/trpc/react";
import { EventFormFields } from "./event-form-fields";
import { type EventItem } from "./types";

type Props = {
  event: EventItem;
  onClose: () => void;
  onDelete: (event: EventItem) => void;
};

export function EditEventDialog({ event, onClose, onDelete }: Props) {
  const utils = api.useUtils();
  const notify = useNotify();

  const { control, handleSubmit } = useForm<EventFormInput>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: event.title,
      description: event.description ?? "",
      date: event.date,
      importance: event.importance,
    },
  });

  const updateEvent = api.event.update.useMutation({
    onSuccess: async () => {
      await utils.event.list.invalidate();
      notify("Event updated");
      onClose();
    },
  });

  const onSubmit = (values: EventFormInput) =>
    updateEvent.mutate({ id: event.id, ...values });

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogTitle>Edit event</DialogTitle>

        <DialogContent>
          {updateEvent.error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {updateEvent.error.message}
            </Alert>
          )}
          <EventFormFields control={control} />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            color="error"
            startIcon={<DeleteOutlinedIcon />}
            onClick={() => onDelete(event)}
            disabled={updateEvent.isPending}
            sx={{ mr: "auto" }}
          >
            Delete
          </Button>
          <Button onClick={onClose} disabled={updateEvent.isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={updateEvent.isPending}
          >
            {updateEvent.isPending ? "Saving..." : "Save changes"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

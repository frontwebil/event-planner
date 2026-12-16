"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { addHours, startOfHour } from "date-fns";
import { useForm } from "react-hook-form";

import { useNotify } from "~/components/providers/notification-provider";
import { eventFormSchema, type EventFormInput } from "~/lib/validators/events";
import { api } from "~/trpc/react";
import { EventFormFields } from "./event-form-fields";

type Props = {
  defaultDate?: Date;
  onClose: () => void;
};

export function CreateEventDialog({ defaultDate, onClose }: Props) {
  const utils = api.useUtils();
  const notify = useNotify();

  const { control, handleSubmit } = useForm<EventFormInput>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      date: defaultDate ?? startOfHour(addHours(new Date(), 1)),
      importance: "NORMAL",
    },
  });

  const createEvent = api.event.create.useMutation({
    onSuccess: async () => {
      await utils.event.list.invalidate();
      notify("Event created");
      onClose();
    },
  });

  const onSubmit = (values: EventFormInput) => createEvent.mutate(values);

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogTitle>New event</DialogTitle>

        <DialogContent>
          {createEvent.error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {createEvent.error.message}
            </Alert>
          )}
          <EventFormFields control={control} />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={createEvent.isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={createEvent.isPending}
          >
            {createEvent.isPending ? "Creating..." : "Create event"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

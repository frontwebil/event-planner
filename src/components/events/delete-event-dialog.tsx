"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import { useNotify } from "~/components/providers/notification-provider";
import { api } from "~/trpc/react";
import { type EventItem } from "./types";

type Props = {
  event: EventItem;
  onClose: () => void;
};

export function DeleteEventDialog({ event, onClose }: Props) {
  const utils = api.useUtils();
  const notify = useNotify();

  const deleteEvent = api.event.delete.useMutation({
    onSuccess: async () => {
      await utils.event.list.invalidate();
      notify("Event deleted");
      onClose();
    },
  });

  return (
    <Dialog open onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Delete event?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          <strong>{event.title}</strong> will be permanently deleted. This
          action cannot be undone.
        </DialogContentText>
        {deleteEvent.error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {deleteEvent.error.message}
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={deleteEvent.isPending}>
          Cancel
        </Button>
        <Button
          color="error"
          variant="contained"
          disabled={deleteEvent.isPending}
          onClick={() => deleteEvent.mutate({ id: event.id })}
        >
          {deleteEvent.isPending ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

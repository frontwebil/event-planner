import Container from "@mui/material/Container";
import { redirect } from "next/navigation";

import { EventsView } from "~/components/events/events-view";
import { AppHeader } from "~/components/layout/app-header";
import { auth } from "~/server/auth";
import { api, HydrateClient } from "~/trpc/server";

export default async function HomePage() {
  const session = await auth();
  if (!session) redirect("/login");

  void api.event.list.prefetch({ search: "", importance: [] });

  return (
    <HydrateClient>
      <AppHeader
        name={session.user.name}
        email={session.user.email}
        image={session.user.image}
      />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <EventsView />
      </Container>
    </HydrateClient>
  );
}

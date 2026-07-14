import {Hono} from "hono";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";

const app = new Hono();
app.get("/api/events", async (c) => {
    const response = await fetch(
        "https://wiki.fosscell.org/api.php?action=cargoquery&tables=Events&fields=title,year,month,day,description,type,organizer&format=json&origin=*"
    );
    const data = await response.json();
    const events = data.cargoquery
        .filter((item: any) => {
            const event = item.title;
            return event.year && event.month && event.day;
        })
        .map((item: any) => {
            const event = item.title;
            return {
                title: event.title,
                start: `${event.year}-${event.month.trim().padStart(2, "0")}-${event.day.trim().padStart(2, "0")}`,
                extendedProps: {
                    description: event.description,
                    organizer: event.organizer,
                    type: event.type,
                },
            };
        });

    return c.json(events);
});

app.get("/", serveStatic({ root: "./public", path: "index.html" }));
app.use("/*", serveStatic({ root: "./public" }));

serve({
    fetch: app.fetch,
    port: 3000
});

console.log("Server running on http://localhost:3000");
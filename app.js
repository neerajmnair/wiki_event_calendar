let calendar;

let allEvents = [];

document.addEventListener("DOMContentLoaded",async() => {
    const calendarEl = document.getElementById("calendar");
    allEvents = await fetchEvents();

    console.log(allEvents)
    document.getElementById("searchBtn")
.addEventListener("click", () => {

   console.log("Search clicked");
    const query = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const matches = allEvents.filter(event =>
    event.title.toLowerCase().includes(query)
);
const results = document.getElementById("searchResults");
    results.innerHTML = "";
    if (matches.length === 0) {

    results.innerHTML = `
        <div class="no-results">
            No events found.
        </div>
    `;

    return;
}
    console.log(matches);
    matches.forEach(event => {

    const div = document.createElement("div");
    div.className = "search-item";
    div.textContent =
        `${event.title} (${event.start})`;
    div.style.cursor = "pointer";

div.addEventListener("click", () => {

    calendar.gotoDate(event.start);

});

    results.appendChild(div);

});

});
    calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: "dayGridMonth",
        initialDate: "2005",
        events: allEvents,
        eventClick: function(info) {
         document.getElementById("eventTitle").textContent =
        info.event.title;
    
    document.getElementById("eventDate").textContent =
        info.event.start.toDateString();

    document.getElementById("eventOrganizer").textContent =
        info.event.extendedProps.organizer;

    document.getElementById("eventType").textContent =
        info.event.extendedProps.type;

    document.getElementById("eventDescription").textContent =
        info.event.extendedProps.description;

    document.getElementById("eventPage").href =
        `https://wiki.fosscell.org/${info.event.title.replace(/ /g, "_")}`;

    document.getElementById("eventModal").classList.remove("hidden");
    }
    });

    calendar.render();
    document.getElementById("closeBtn").addEventListener("click", () => {
    document.getElementById("eventModal")
        .classList.add("hidden");

});
});
async function fetchEvents() {

    const response = await fetch(
        "https://wiki.fosscell.org/api.php?action=cargoquery&tables=Events&fields=title,year,month,day,description,type,organizer&format=json&origin=*"
    );

    const data = await response.json();
    console.log(data);
    return data.cargoquery
    .filter(item => {
        const e = item.title;
        return e.year && e.month && e.day;
    })
    .map(item => {
        const event = item.title;

        return {
            title: event.title,
            start: `${event.year}-${event.month.trim().padStart(2, "0")}-${event.day.trim().padStart(2, "0")}`,
            extendedProps: {
        description: event.description,
        organizer: event.organizer,
        type: event.type
    }
        };
    });

}
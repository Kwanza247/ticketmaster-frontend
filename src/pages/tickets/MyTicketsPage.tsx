import { useEffect, useState } from "react";

import { getMyTickets } from "../../services/ticket.service";

const MyTicketsPage = () => {
  const [tickets, setTickets] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchTickets =
      async () => {
        try {
          const response =
            await getMyTickets();

          setTickets(
            response.data
          );
        } catch (
          error
        ) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    fetchTickets();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        My Tickets
      </h1>

      {tickets.length ===
      0 ? (
        <p>
          No tickets found.
        </p>
      ) : (
        tickets.map(
          (ticket) => (
            <div
              key={
                ticket._id
              }
              className="border rounded-lg p-4 mb-4 shadow"
            >
              <h2 className="font-bold text-xl">
                {
                  ticket
                    .eventId
                    .title
                }
              </h2>

              <p>
                {
                  ticket
                    .eventId
                    .venue
                }
              </p>

              <p>
                {
                  ticket
                    .eventId
                    .date
                }
              </p>

              <p>
                Ticket #
                {" "}
                {
                  ticket.ticketNumber
                }
              </p>
            </div>
          )
        )
      )}
    </div>
  );
};

export default MyTicketsPage;
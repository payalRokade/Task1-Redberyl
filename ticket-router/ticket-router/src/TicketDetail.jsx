import { Link, useParams } from 'react-router-dom';

export default function TicketDetail({ tickets }) {
  // React Router already decodes params, so don't call decodeURIComponent again.
  const { id } = useParams();
  const ticket = tickets.find((t) => String(t.id) === id);

  return (
    <>
      <Link to="/ticket">Back to tickets</Link>
      {ticket ? (
        <>
          <h1>{ticket.title}</h1>
          <p>Status: {ticket.status}</p>
        </>
      ) : (
        <h1>Ticket not found</h1>
      )}
    </>
  );
}

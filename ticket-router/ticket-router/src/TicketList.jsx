import { Link } from 'react-router-dom';
import { isSafeId, ticketPath } from './ticketPath.js';

export default function TicketList({ tickets }) {
  return (
    <>
      <h1>Tickets</h1>
      {tickets.length === 0 ? (
        <p>No tickets yet.</p>
      ) : (
        <ul className="list">
          {tickets.map(({ id, title, status }) => {
            const row = (
              <>
                <span>{title}</span>
                <span className="status">{status}</span>
              </>
            );
            return (
              <li key={id}>
                {isSafeId(id) ? (
                  <Link className="row" to={ticketPath(id)}>{row}</Link>
                ) : (
                  <div className="row">{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

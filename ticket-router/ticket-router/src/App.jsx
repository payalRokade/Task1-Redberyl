import { Navigate, Route, Routes, Link } from 'react-router-dom';
import TicketList from './TicketList.jsx';
import TicketDetail from './TicketDetail.jsx';

export default function App({ tickets }) {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Navigate to="/ticket" replace />} />
        <Route path="/ticket" element={<TicketList tickets={tickets} />} />
        <Route path="/ticket/:id" element={<TicketDetail tickets={tickets} />} />
        <Route
          path="*"
          element={<p>Page not found. <Link to="/ticket">Back to tickets</Link></p>}
        />
      </Routes>
    </main>
  );
}

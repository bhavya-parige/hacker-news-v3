import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className='status'>
      <h2>404</h2>
      <p>Page not found.</p>
      <Link to='/' style={{ color: "white" }}>Go Home</Link>
    </main>
  );
}
import {Link} from 'react-router';

export function NotFoundPage() {
  <title>Six Cities - 404</title>;
  return (
    <div className="page page--gray page--main">
      <main className="page__main">
        <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
          <h1>404 Not Found</h1>
          <p>Page not found</p>
          <Link to="/" style={{color: '#4481c3'}}>Go to main page</Link>
        </div>
      </main>
    </div>
  );
}

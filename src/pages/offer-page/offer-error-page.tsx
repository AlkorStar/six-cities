import {useRouteError, isRouteErrorResponse, Link} from 'react-router';

export function OfferErrorPage() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
      <h1>{isNotFound ? '404 Not Found' : 'Server Error'}</h1>
      <p>{isNotFound ? 'Offer not found' : 'Could not load offer'}</p>
      <Link to="/" className="button">Go to main page</Link>
    </div>
  );
}

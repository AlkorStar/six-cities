import {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {selectAuthInfo} from '../../store/selectors';
import {login} from '../../store/api-actions';
import {changeCity} from '../../store/slices/city-slice';
import {CITIES} from '../../constants';

const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).+$/;

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authInfo = useAppSelector(selectAuthInfo);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [randomCity] = useState(
    () => CITIES[Math.floor(Math.random() * CITIES.length)],
  );

  useEffect(() => {
    document.title = 'Six Cities - Login';
  }, []);

  useEffect(() => {
    if (authInfo) {
      void navigate('/', {replace: true});
    }
  }, [authInfo, navigate]);

  const isPasswordValid = PASSWORD_PATTERN.test(password);

  const handleSubmit = async (evt: React.SyntheticEvent) => {
    evt.preventDefault();
    if (isSubmitting) {
      return;
    }
    if (!isPasswordValid) {
      setError('Password must contain at least one letter and one digit');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await dispatch(login({email, password})).unwrap();
      void navigate('/', {replace: true});
    } catch {
      setError('Could not sign in. Check your email and password');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <title>Six Cities - Login</title>

      <div className="container login">
        <section className="login__panel" aria-labelledby="login-title">
          <h1 className="login__title" id="login-title">Sign in</h1>

          <form
            className="login__form" onSubmit={(evt) => {
              void handleSubmit(evt);
            }} noValidate
          >
            <div className="login__group">
              <label className="login__label" htmlFor="login-email">E-mail</label>
              <input
                className="field"
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                value={email}
                onChange={(evt) => {
                  setEmail(evt.target.value);
                }}
              />
            </div>

            <div className="login__group">
              <label className="login__label" htmlFor="login-password">Password</label>
              <input
                className={`field ${error && !isPasswordValid ? 'field--error' : ''}`}
                id="login-password"
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(evt) => {
                  setPassword(evt.target.value);
                }}
              />
              <p className="login__hint" id="login-password-hint">
                Password must contain at least one letter and one digit
              </p>
              {error && <p className="form-error">{error}</p>}
            </div>

            <button
              className="button login__submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </section>

        <Link
          className="login__city"
          to="/"
          onClick={() => {
            dispatch(changeCity(randomCity));
          }}
        >
          <img className="login__city-image" src="/img/offers/15.jpg" width="800" height="600" alt="" />
          <span className="login__city-text">
            <span className="login__city-caption">Explore</span>
            <span className="login__city-name">{randomCity}</span>
          </span>
        </Link>
      </div>
    </>
  );
}

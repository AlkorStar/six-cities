export function LoginPage() {
  <title>Six Cities - Login</title>;
  return (
    <div className="page page--gray page--login">
      <main className="page__main page__main--login">
        <div className="container">
          <div className="page__login-container">
            <section className="login">
              <header className="login__header">
                <h2 className="login__title">Sign in</h2>
              </header>
              <div className="login__form">
                <form className="login__form" action="#" method="post">
                  <div className="login__input-wrapper form__input-wrapper">
                    <label className="visually-hidden" htmlFor="email">E-mail</label>
                    <input className="login__input form__input" type="email" id="email" name="email" placeholder="Email" required />
                  </div>
                  <div className="login__input-wrapper form__input-wrapper">
                    <label className="visually-hidden" htmlFor="password">Password</label>
                    <input className="login__input form__input" type="password" id="password" name="password" placeholder="Password" required />
                  </div>
                  <button className="login__submit form__submit button" type="submit">Sign in</button>
                </form>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

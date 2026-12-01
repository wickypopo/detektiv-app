import { useState } from "react";

function Login({ setAuth }) {
  const [loginFailed, setLoginFailed] = useState(false);

  function checkLogin(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const username = form.get("username");
    const password = form.get("password");

    if (username === "detektiv" && password === "123") {
      setAuth(true);
      localStorage.setItem("authenticated", true);
    } else {
      setLoginFailed(true);
    }
  }
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <section className="flex flex-1 flex-col justify-center p-3 sm:p-10">
        <div className="material-out flex flex-col p-2 z-10">
          <div className="flex bg-primary px-2 py-2 gap-2 justify-between">
            <span className="text-white text-2xl leading-none mt-1">
              Welcome to Windows
            </span>
          </div>
          <form
            onSubmit={(e) => checkLogin(e)}
            onReset={() => setLoginFailed(false)}
            className="flex flex-col items-center justify-center gap-4 px-2 py-6"
          >
            <span>Type a user name and password to log on to Windows</span>
            <div>
              <div className="flex flex-col gap-2">
                <label className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:items-center">
                  User name
                  <input
                    name="username"
                    autoComplete="username"
                    className="material-in min-w-0 bg-white p-2"
                  />
                </label>
                <label className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:items-center">
                  Password
                  <input
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    className="material-in min-w-0 bg-white p-2"
                  />
                </label>
              </div>
            </div>
            {loginFailed ? (
              <span role="alert" className="text-red-700">
                Wrong password! Please try again!
              </span>
            ) : null}

            <div className="flex gap-2">
              <button type="submit" className="material-out px-5 py-2 active:material-in sm:px-10">
                OK
              </button>
              <button type="reset" className="material-out px-5 py-2 active:material-in sm:px-10">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Login;

import { useState } from "react";

const users = [
  {
    username: "Karl",
    password: "12345",
    data: [
      {
        id: 1,
        date: "1997-11-03",
        description: "ATM Withdrawal",
        amount: -200.0,
        balance: 1842.55,
      },
      {
        id: 2,
        date: "1997-11-02",
        description: "Salary",
        amount: 2450.0,
        balance: 2042.55,
      },
      {
        id: 3,
        date: "1997-11-01",
        description: "Central Station Cafe",
        amount: -18.75,
        balance: -407.45,
      },
      {
        id: 4,
        date: "1997-10-31",
        description: "Transfer to D. Reed",
        amount: -750.0,
        balance: -388.7,
      },
    ],
  },
  {
    username: "Freddy",
    password: "123",
    data: [
      {
        id: 1,
        date: "1997-11-03",
        description: "ATM Withdrawal",
        amount: -200.0,
        balance: 1842.55,
      },
      {
        id: 2,
        date: "1997-11-02",
        description: "Salary",
        amount: 2450.0,
        balance: 2042.55,
      },
      {
        id: 3,
        date: "1997-11-01",
        description: "Central Station Cafe",
        amount: -18.75,
        balance: -407.45,
      },
      {
        id: 4,
        date: "1997-10-31",
        description: "Transfer to D. Reed",
        amount: -750.0,
        balance: -388.7,
      },
      {
        id: 5,
        date: "1997-10-30",
        description: "City Taxi",
        amount: -34.2,
        balance: 361.3,
      },
      {
        id: 6,
        date: "1997-10-29",
        description: "Electronics Store",
        amount: -129.99,
        balance: 395.5,
      },
      {
        id: 7,
        date: "1997-10-28",
        description: "Cash Deposit",
        amount: 500.0,
        balance: 525.49,
      },
      {
        id: 8,
        date: "1997-10-27",
        description: "Hotel Raven",
        amount: -86.0,
        balance: 25.49,
      },
    ],
  },
];

export default function BankingProgram() {
  const [user, setUser] = useState(false);
  const [auth, setAuth] = useState(false);

  function checkAuth(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const username = form.get("username");
    const password = form.get("password");

    users.map((user) => {
      if (username === user.username && password === user.password) {
        console.log("correct credentials");
        setUser(user);
      }
      if (username !== user.username) {
        console.log("user not found");
      }
      if (password !== user.password) {
        console.log("wrong password");
      }
    });
  }

  return (
    <>
      <div className="flex flex-1 flex-col p-6 bg-red-600">
        {user ? (
          <div>
            <span>Welcome {user.username}</span>
            <div>
              {user.data.map((auszug) => (
                <div className="flex-1 material-in p-3 flex flex-col">
                  <span>Description: {auszug.description}</span>
                  <span>Amount: {auszug.amount}€</span>
                  <span className="font-bold">
                    {" "}
                    Final Balance: {auszug.balance}€
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 justify-center">
            <form
              onSubmit={(e) => checkAuth(e)}
              className="flex flex-1 flex-col gap-2 justify-center text-white"
            >
              <img
                src="/icons/MasterCard.png"
                className="size-40 absolute top-40 left-1/2 -translate-x-1/2"
              />
              <label className="flex flex-col">
                <span>Username</span>
                <input
                  className="material-in bg-white text-black pl-2 py-2 focus:outline-2 focus:outline-dark"
                  type="text"
                  name="username"
                />
              </label>
              <label className="flex flex-col">
                <span>Password</span>
                <input
                  className="material-in bg-white text-black pl-2 py-2 focus:outline-2 focus:outline-dark"
                  type="text"
                  name="password"
                  placeholder="*****"
                />
              </label>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="
                text-black 
                px-4
                py-1
                material-out
                active:material-in"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}

import { useAuth } from "./features/auth/authContext";

const App = () => {
  const { user, login, logout } = useAuth();
  return (
    <div className="p-6">
      <h1>Auth Test</h1>

      {user ? (
        <>
          <p>logged in as: {user.name}</p>
          <p>role: {user.role}</p>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded active:scale-95"
            onClick={() => logout()}
          >
            Logout
          </button>
        </>
      ) : (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded active:scale-95"
          onClick={() => login({
            id: 1,
            name: "Atif",
            role: "admin",
          })}
        >
          Login
        </button>
      )}
    </div>
  );
};

export default App;

type WelcomeProps = {
  username: string;
  isPremium: boolean;
};

function Welcome({ username, isPremium }: WelcomeProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800">
        Hello, {username}
      </h2>

      {isPremium ? (
        <p className="mt-2 text-green-600 font-medium">
          Welcome back, premium user!
        </p>
      ) : (
        <p className="mt-2 text-gray-500 font-medium">
          Welcome, guest
        </p>
      )}
    </div>
  );
}

export default Welcome;
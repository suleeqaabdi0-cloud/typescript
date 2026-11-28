type ProductCardProps = {
  name: string;
  price: number;
  description?: string;
};

function ProductCard({ name, price, description }: ProductCardProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-2 text-gray-600">${price}</p>
      {description && <p className="mt-2 text-gray-500">{description}</p>}
    </div>
  );
}

type WelcomeProps = {
  username: string;
  isPremium: boolean;
};

function Welcome({ username, isPremium }: WelcomeProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-xl font-semibold">Welcome, {username}!</h2>
      <p className="mt-2 text-gray-600">
        {isPremium ? "Premium member" : "Standard member"}
      </p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-600 text-center mb-10">
          TypeScript React Exercises
        </h1>

        {/* Welcome Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Welcome username="Osman" isPremium={true} />

          <Welcome username="Ahmed" isPremium={false} />
        </div>

        {/* Product Cards */}
        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard
            name="Laptop"
            price={800}
            description="Core i7, 16GB RAM, 512GB SSD"
          />

          <ProductCard
            name="Mouse"
            price={25}
            description="Wireless mouse with USB receiver"
          />

          <ProductCard
            name="Keyboard"
            price={40}
          />
        </div>

      </div>
    </div>
  );
}

export default App;
function App() {
  const products = [
    {
      id: 1,
      bgColor: "bg-yellow-400",
      textColor: "text-yellow-950",
      name: "CLORO",
    },
    {
      id: 2,
      bgColor: "bg-blue-400",
      textColor: "text-blue-950",
      name: "DESINFECTANTE",
    },
    {
      id: 3,
      bgColor: "bg-green-400",
      textColor: "text-green-950",
      name: "JABÓN LÍQUIDO",
    },
  ];

  return (
    <section className="flex flex-col h-[100svh] w-full justify-between items-center bg-[url('/src/assets/gota.png')] bg-cover bg-center bg-gray-900 border-4 border-gray-800">
      {products?.map((product) => (
        <article
          key={product.id}
          className="relative flex h-1/3 w-full items-end border-2 border-gray-800 hover:cursor-pointer hover:brightness-110 transition-all"
        >
          <div className={`absolute inset-0 ${product.bgColor} opacity-30`} />

          <p
            className={`relative p-5 text-3xl sm:text-4xl font-bold ${product.textColor}`}
          >
            {product.name}
          </p>
        </article>
      ))}
    </section>
  );
}

export default App;

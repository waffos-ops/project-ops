export default function Stats() {
  const stats = [
    { label: "Year\nExperience", value: "7" },
    { label: "Products\nSold", value: "100k+" },
    { label: "Active\nUsers", value: "10k+" },
    { label: "Positive\nReviews", value: "30k+" },
  ];

  return (
    <section className="w-full px-5">
      <div
        className="mx-auto w-full max-w-[1200px]
                   bg-[#99d522] text-white rounded-xl shadow-lg
                   flex justify-between items-center
                   py-8 px-6 sm:px-12 mt-10"
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex-1 text-center px-4 sm:px-6
              ${index !== stats.length - 1 ? "border-r border-white/40" : ""}
            `}
          >
            <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
            <p className="text-sm whitespace-pre-line leading-tight">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
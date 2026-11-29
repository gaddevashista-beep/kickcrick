
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex justify-between items-center p-6 border-b border-slate-800">
        <h1 className="text-3xl font-black text-orange-500">
          KICKCRICK
        </h1>
        <span className="text-gray-400">IPL AUCTION 2027</span>
      </nav>

      <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6">
        <p className="text-orange-500 tracking-[5px] mb-6">
          THE ULTIMATE CRICKET AUCTION
        </p>

        <h2 className="text-5xl md:text-7xl font-black">
          BUILD YOUR
          <span className="block text-orange-500">
            DREAM TEAM
          </span>
        </h2>

        <p className="text-gray-400 mt-6 max-w-xl">
          Experience the excitement of a live cricket auction.
          Create your team, compete with friends and bid for players.
        </p>

        <button className="mt-10 bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-xl font-bold">
          ENTER AUCTION
        </button>
      </section>
    </main>
  );
}

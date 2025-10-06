
export function Bomb({ children }) {
  return (
    <div className="mt-24 p-4 md:p-8 lg:p-12 bg-white text-center">
        <button
        className="inline-block rounded bg-cyan-300 px-4 py-2 font-medium text-cyan-900 hover:bg-cyan-200 focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-200"
        onClick={() => {
            console.log('bombed')
        }}
        >
            Drop da bomb!
        </button>
    </div>
  );
}
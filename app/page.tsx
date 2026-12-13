import { cacheLife } from 'next/cache'

export default async function Home() {
  return (
    <>
      <nav className="flex items-center justify-center p-4 bg-gray-100 border-b">
        <span className="text-lg item-center font-bold no-bg p-2">Home</span>
        <NavBtn text="Home" id="home-btn" />
        <NavBtn text="Games" id="games-btn" />
        <NavBtn text="Tools" id="tools-btn" />
        <NavBtn text="About" id="about-btn" />
      </nav>
      <div className="flex flex-col items-center justify-center main-outer">
        <main className="flex flex-col flex-1 p-4">
          <span className="flex text-lg text-gray-700 justify-center">
            Home
          </span>
          <h1 className="text-2xl font-bold">Welcome to the Home Page</h1>
        </main>
      </div>
      <footer className="flex items-center justify-center p-4 border-t">
        <p className="text-sm text-gray-500 no-bg">
          &copy; {await getCurrentYear()} <a href="https://github.com/anuser88/" className="no-bg hover:underline">
            ezx6t
          </a>. All rights reserved.
        </p>
      </footer>
    </>
  );
}

function NavBtn({ text, id }: { text: string; id: string }) {
  return (
    <button
      className="text-lg font-semibold p-2 rounded"
      id={id}
    >
      {text}
    </button>
  );
}

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

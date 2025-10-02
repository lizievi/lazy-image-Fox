import {RandomFox} from './components/RandomFox'
export default function Home() {
  return (
    <div>
      <main className='flex flex-col justify-center items-center gap-4'>
        <h1 className="text-3xl font-bold underline">Zorrito</h1>
        <RandomFox />
      </main>
      <footer></footer>
    </div>
  );
}

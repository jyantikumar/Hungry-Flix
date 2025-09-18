import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <div>
  <div className="bg-slate-950 p-4 flex justify-between text-white px-3">
    <div>
      <a href="#">HUNGRY FLIX</a>
    </div>
    <div className="flex space-x-6">
      <a href="#" class="hover:underline">Home</a>
      <a href="#" class="hover:underline">Movies</a>
      <a href="#" class="hover:underline">Series</a>

      <a href="#" class="hover:underline">Log In</a>
    </div>
  </div>
</div>
<div className="bg-gray-900 text-white min-h-screen max-h-full p-8">
  <div className="bg-gray-700 text-white h-100 p-8 flex flex-col items-center justify-center space-y-4 rounded-lg">
    <h2 className="text-4xl">Welcome to Hungry Flix!</h2>
    <p>Watch your favorites anytime, anywhere</p>
    <button className="bg-red-900 px-4 py-2 rounded hover:bg-red-700">
      Start Watching!
    </button>
  </div>
  
  <div className="mt-8 ">
          <h3 className="text-2xl mb-4">Featured Movies</h3>
          <div className="flex flex-row space-x-4">
            <img
              src="https://stat4.bollywoodhungama.in/wp-content/uploads/2023/12/Hi-Papa.jpg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            />
          <img
              src="https://m.media-amazon.com/images/M/MV5BYjFiOTdmNDMtMGE4NS00MmFhLThlNTUtZGQ3NzZiMDg2ZDRkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            /> <img
              src="https://miro.medium.com/1*Elgw69M-qkw-KWL1IQDXWg.jpeg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            /> <img
              src="https://m.media-amazon.com/images/M/MV5BMTcyMTMzNzE5N15BMl5BanBnXkFtZTcwNzg5NjM5Nw@@._V1_.jpg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            /> <img
              src="https://m.media-amazon.com/images/M/MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@._V1_.jpg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            />
             <img
              src="https://m.media-amazon.com/images/M/MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@._V1_.jpg"
              className="h-60 w-50 rounded"
              alt="Movie 1"
            />"
          </div>
        </div>
      </div>


 

           </>
  )
}

export default App

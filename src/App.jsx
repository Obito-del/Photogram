import { useState } from "react"
import Photogram from "./component/Photogram"

function App() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("")

  

  return (
    <div>
      <Photogram posts={posts} setPosts={setPosts}
       searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
    </div>
  )
}

export default App

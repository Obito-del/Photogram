import { useEffect, useState } from "react"

function Photogram({posts, setPosts, searchQuery, setSearchQuery}) {
    
    const [comment, setComment] = useState([])
    const [activePostId, setActivePostId] = useState(null)
    const [newTitle, setNewTitle] = useState("")
    const [newBody, setNewBody] = useState("")
    const [editingId, setEditingId] = useState(null)
    const [editTitle, setEditeTitle] = useState("")

    useEffect(() => {
    fetch("https://dummyjson.com/posts").then((res) => res.json())
    .then((data) => setPosts(data.posts));
  }, [setPosts])

  //search function
  function handlSearch() {
    fetch(`https://dummyjson.com/posts/search?q=${searchQuery}`).then((res) => res.json())
    .then((data) => setPosts(data.posts));
  }

  //comment function
  function handleComments(postId) {
    if(activePostId === postId) {
        setActivePostId(null);
        return;
    }

    fetch(`https://dummyjson.com/posts/${postId}/comments`).then((res) => res.json())
    .then((data) => {
        setComment(data.comments);
        setActivePostId(postId);
    });
  }

  //post function
  function handlePosts() {
    fetch(`https://dummyjson.com/posts/add`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify({title: newTitle, body: newBody, userId: 1})
    })
    .then((res)=> res.json())
    .then((newPost) => {
        newPost.isOwn = true;
        setPosts([newPost, ...posts]);
        setNewTitle("");
        setNewBody("");
    });
  }

  // edit function 
  function handleEdit(post) {
      setEditingId(post.id)
    setEditeTitle(post.title)
  }

  function handelSaveEdit(id) {
    fetch(`https://dummyjson.com/posts/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify({title: editTitle})
    })
    .then((res) => res.json())
    .then((updatePost) => {
        console.log("API return", updatePost)
        setPosts(posts.map((p) => (p.id === id ? {...p, ...updatePost, title: editTitle} : p)));
        setEditingId(null);
    })
  }

  //delete function 
  function handleDelete(id) {
    fetch(`https://dummyjson.com/posts/${id}`, {
        method: "DELETE"
    })
    .then(()=> {
        setPosts(posts.filter((p) => p.id !== id))
    });
  }
  return (
    
    <div>
        <input type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)} 
        />
        <button onClick={()=> handlSearch()}>Search</button>

        <div>
            <input type="text"
            placeholder="Title"
            value={newTitle}
            onChange={(e)=> setNewTitle(e.target.value)} />

            <input type="text"
            placeholder="Body"
            value={newBody}
            onChange={(e)=> setNewBody(e.target.value)} />

            <button onClick={()=> handlePosts()}>Add Post</button>
        </div>

      {posts.map((post) => (
        <div key={post.id}>
            <img src={`https://picsum.photos/seed/${post.id}/500/500`} alt="" width={200}/>

            {editingId === post.id ? (
                <div>
                    <input type="text"
                    value={editTitle}
                    onChange={(e) => setEditeTitle(e.target.value)} />
                    <button onClick={()=> handelSaveEdit(post.id)}>Save</button>
                </div>
            ) : (
                <p>{post.title}</p>
            )}

            <p>{post.reactions ? post.reactions.likes : 0} likes</p>

            <button onClick={() => handleComments(post.id)}>Comments</button>
            {post.isOwn && <button onClick={()=> handleEdit(post)}>Edit</button>}
            {post.isOwn && <button onClick={()=> handleDelete(post.id)}>Delete</button>}

            {activePostId === post.id && (
                <div>
                    {comment.map((c)=> (
                        <p key={c.id}>
                            <b>{c.user.username}</b> : {c.body}
                        </p>
                    ))}
                </div>
            )}
        </div>
      ))}
    </div>
  )
}

export default Photogram

import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { fetchData } from './store/dataSlice'
import { useState } from 'react'

export default function App() {
  const [showPosts, setShowPosts] = useState(false)
  const { posts, isLoading, error } = useSelector((state) => state.data)
  const dispatch = useDispatch()

  const fetchPosts = () => {
    dispatch(fetchData())
  }

  const handleShowPosts = () => {
    if (posts.length > 0) {
      setShowPosts(true)
    }
    console.log(posts)
  }

  return (
    <div>
      <button onClick={fetchPosts} disabled={isLoading}>
        {isLoading ? 'Загрузка' : 'Получит посты'}
      </button>
      <button onClick={handleShowPosts}>Показать посты</button>
      {error && <p>Ошибка: {error}</p>}
      {showPosts && (
        <div>
          <h3>Списоп постов</h3>
          <ul>
            {posts.map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

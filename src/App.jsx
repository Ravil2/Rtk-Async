import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { fetchData } from './store/dataSlice'
import { useState } from 'react'
import { useRef } from 'react'

export default function App() {
  const [showPosts, setShowPosts] = useState(false)
  const { posts, isLoading, error } = useSelector((state) => state.data)
  const dispatch = useDispatch()
  const fetchPromise = useRef()

  const fetchPosts = () => {
    fetchPromise.current = dispatch(fetchData('https://dummyjson.com/posts'))
  }

  const handleShowPosts = () => {
    if (posts.length > 0) {
      setShowPosts(true)
    }
    console.log(posts)
  }

  const handleCancelFetch = () => {
    if (fetchPromise.current) {
      fetchPromise.current.abort()
    }
  }

  return (
    <div>
      <button onClick={fetchPosts} disabled={isLoading}>
        {isLoading ? 'Загрузка' : 'Получит посты'}
      </button>
      <button onClick={handleShowPosts}>Показать посты</button>
      {isLoading && (
        <button onClick={handleCancelFetch}>Отменить запрос</button>
      )}
      {error && (
        <div>
          {error.status === 404 && <p>Данные не найдены</p>}
          {error.status === 0 && ''}
          {error.status === 'NETWORK_ERROR' && <p>Нет подключения</p>}
        </div>
      )}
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

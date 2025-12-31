import React, { useEffect, useState } from 'react'
import NewsItems from './NewsItems'

function NewsBoard({ category }) {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`

    fetch(url)
      .then(response => response.json())
      .then(data => setArticles(data.articles || []))
      .catch(error => console.error("Error fetching news:", error))
  }, [category])

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      <div className="row">
        {articles?.map((news, index) => (
          <div className="col-md-4 d-flex justify-content-center mb-3" key={index}>
            <NewsItems
              title={news.title || "No Title Available"}
              description={news.description || "No Description Available"}
              src={news.urlToImage || "https://via.placeholder.com/300"}
              url={news.url}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default NewsBoard

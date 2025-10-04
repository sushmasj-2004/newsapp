import React, { useEffect, useState } from "react";

const categories = ["general", "business", "entertainment", "health", "science", "sports", "technology"];

const News = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = async (selectedCategory) => {
    setLoading(true);
    try {
      const apiKey = process.env.REACT_APP_NEWS_API_KEY;
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${selectedCategory}&apiKey=${apiKey}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setArticles(data.articles);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(category);
  }, [category]);

  return (
    <div>
      <h1>NewsMonkey - Top Headlines</h1>

      {/* Category Selector */}
      <div style={{ marginBottom: "20px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              backgroundColor: category === cat ? "#007bff" : "#eee",
              color: category === cat ? "#fff" : "#000",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* News Articles */}
      {loading ? (
        <p>Loading news...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : articles.length === 0 ? (
        <p>No articles found</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {articles.map((article, index) => (
            <div key={index} style={{ border: "1px solid #ccc", padding: "10px", width: "300px" }}>
              {article.urlToImage && (
                <img src={article.urlToImage} alt={article.title} style={{ width: "100%", height: "auto" }} />
              )}
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                Read more
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;

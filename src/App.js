import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './Header';
import Categorybar from './Categorybar';
import Searchbar from './Searchbar';
import Newscard from './Newscard';

const API_KEY= process.env.REACT_APP_NEWS_API_KEY;


function App() {
  const [selectedCategory, setSelectedCategory]= useState('General');
  const [searchQuery, setSearchQuery]= useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  
 
  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const fetchNews = async () => {
    setLoading(true);
    const category = selectedCategory.toLowerCase();
    const url = `https://newsapi.org/v2/top-headlines?category=${category}&language=en&apiKey=${API_KEY}`;

    const response= await fetch(url);
    const data= await response.json();
    console.log('API response:', data);
    setArticles(data.articles || []);
    setLoading(false);
  };
  const searchNews = async (query) => {
    setLoading(true);
    const url= `https://newsapi.org/v2/everything?q=${query}&language=en&apikey=${API_KEY}`;
    const response = await fetch(url);
    const data= await response.json();
    setArticles(data.articles);
    setLoading(false);
  }

  return (
    <div className="app">
      <Header />
      <Categorybar selected={selectedCategory} onSelect={setSelectedCategory}/>
      <Searchbar 
        query={searchQuery} 
        onSearch={(value) => {
          setSearchQuery(value);
          if (value.length >3) searchNews(value);
        }} />
      {loading ? (
        <p className='status-text'>Loading...</p>
      ): (
        <div className="news-grid">
          {articles.map((article, index) => (
            <Newscard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

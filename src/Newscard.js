import React from "react";

function Newscard({ article }){
    return (
        <div className="news-card">
            {article.urlToImage && (
                <img src= {article.urlToImage} alt={article.title} className="card-image" />
            )}
            <div className="card-content">
                <span className="card-source">{article.source.name}</span>
                <h2 className="card-title">{article.title}</h2>
                <p className="card-desc">{article.description}</p>
                <a href={article.url} target="_blank" rel="noreferrer" className="card-link">
                    Read more →
                </a>
            </div>
        </div>
    );
}

export default Newscard;
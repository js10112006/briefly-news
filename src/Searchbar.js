import React from "react";

function Searchbar({ query, onSearch }){
    return (
        <div className="search-bar">
            <input type="text" 
            placeholder="Search for news..." 
            value={query} 
            onChange= {(e)=> onSearch(e.target.value)}/>
        </div>
    );
}
export default Searchbar;
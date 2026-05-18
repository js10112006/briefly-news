import React from "react";
const categories= ['General', 'Technology', 'Business', 'Sports', 'Health', 'Science', 'Entertainment'];

function Categorybar({ selected, onSelect }){
    return (
        <div className="category-bar">
            {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selected === category ? 'active' : ''}`}
                  onClick={()=> onSelect(category)}>
                    {category}

                </button>
            ))}
        </div>
    );
}
export default Categorybar;
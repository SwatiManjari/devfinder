function SearchSection()
{
    return(
        <section className="search-section">
            <h1>Find your next favourite developer.</h1>
            <p>
                Explore GitHub profiles, discover projects and connect with developers worldwide.
            </p>
            <div className="search-box">
                <input type="text" placeholder="Search GitHub username..."/>
                <button>Search</button>
            </div>
        </section>
    );
}

export default SearchSection;

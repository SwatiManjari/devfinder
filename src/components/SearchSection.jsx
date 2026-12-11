import {useState} from "react";
import { getUser } from "../services/githubService";

function SearchSection()
{
    const [username, setUsername] = useState("");
    return(
        <section className="search-section">
            <h1>Find your next favourite developer.</h1>
            <p>
                Explore GitHub profiles, discover projects and connect with developers worldwide.
            </p>
            <div className="search-box">
                <input 
                    type="text" 
                    placeholder="Search GitHub username..."
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                />
                <button onClick={async()=>{
                    const data=await getUser(username);
                    console.log(data);
                }}>Search</button>
            </div>
        </section>
    );
}

export default SearchSection;

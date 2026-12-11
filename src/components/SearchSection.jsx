import {useState} from "react";
import { getUser } from "../services/githubService";
import ProfileCard from "./ProfileCard";

function SearchSection()
{
    const [username, setUsername] = useState("");
    const [user, setUser] = useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");

    const handleSearch=async()=>{
        if(!username.trim()){
            setError("Please Enter a username!!");
            return;
        }
        try{
            setLoading(true);
            setError("");
            setUser(null);
            const data=await getUser(username);
            setUser(data);
        }
        catch(err){
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }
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
                <button onClick={handleSearch}>Search</button>
            </div>
            {loading && <p>Searching...</p>}
            {error && <p>{error}</p>}
            {user && <ProfileCard user={user} />}
        </section>
    );
}

export default SearchSection;

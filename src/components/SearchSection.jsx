import {useState} from "react";
import ProfileCard from "./ProfileCard";
import { getUser, getRepos } from "../services/githubService";
import RepoCard from "./RepoCard";

function SearchSection()
{
    const [username, setUsername] = useState("");
    const [user, setUser] = useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");
    const [repos, setRepos] = useState([]);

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
            const repositories=await getRepos(username);
            setRepos(repositories);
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
            {repos.length > 0 && (
            <div className="repo-section">
                <h2>Public Repositories</h2>

                <div className="repo-grid">
                    {repos.map((repo) => (
                        <RepoCard key={repo.id} repo={repo} />
                    ))}
                </div>
            </div>
        )}
        </section>
    );
}

export default SearchSection;

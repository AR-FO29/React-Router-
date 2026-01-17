import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Home = () => {
  const { category } = useParams();
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  const getJoke = () => {
    setLoading(true);
    fetch(`https://v2.jokeapi.dev/joke/${category || "Programming"}`)
      .then(res => res.json())
      .then(data => {
        setJoke(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    getJoke();
  }, [category]);

  return (
    <div className="joke-box">
      {loading ? (
        <p>Loading joke...</p>
      ) : joke ? (
        <>
          {joke.type === "single" ? (
            <h2>{joke.joke}</h2>
          ) : (
            <>
              <h2>{joke.setup}</h2>
              <p>{joke.delivery}</p>
            </>
          )}
        </>
      ) : (
        <p>Click Reset to start!</p>
      )}

      <button onClick={getJoke} style={{ marginTop: "30px" }}>
        Next Joke 😂
      </button>
    </div>
  );
};

export default Home;

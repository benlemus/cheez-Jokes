import JokeHook from "./JokeHook";
import axios from "axios";
import { useEffect, useState, useCallback, useRef } from "react";
import "./JokeList.css";

export default function ShowJokes({
  setIsLoading,
  numJokesToGet = 5,
  isLoading,
}) {
  const [jokes, setJokes] = useState([]);
  const jokesRef = useRef(jokes);

  useEffect(() => {
    jokesRef.current = jokes;
  }, [jokes]);

  const getJokes = useCallback(
    async (keepLocked = true) => {
      setIsLoading(true);
      try {
        let newJokes = [];
        let seenJokes = new Set();

        if (keepLocked) {
          const lockedJokes = jokesRef.current.filter((joke) => joke.locked);

          for (let joke of lockedJokes) {
            newJokes.push(joke);
            seenJokes.add(joke.id);
          }
        }

        while (newJokes.length < numJokesToGet) {
          let res = await axios.get("https://icanhazdadjoke.com", {
            headers: { Accept: "application/json" },
          });
          let joke = res.data;

          if (!seenJokes.has(joke.id)) {
            seenJokes.add(joke.id);
            newJokes.push({ ...joke, votes: 0, locked: false });
          } else {
            console.log("duplicate found!");
          }
        }

        setJokes(newJokes);
        localStorage.setItem("jokes", JSON.stringify(newJokes));
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    },
    [numJokesToGet, setIsLoading],
  );

  const vote = (id, delta) => {
    setJokes((prevJokes) =>
      prevJokes.map((joke) =>
        joke.id === id ? { ...joke, votes: joke.votes + delta } : joke,
      ),
    );
  };

  const handleClear = () => {
    localStorage.clear();
    getJokes(false);
  };

  const toggleLock = (id) => {
    setJokes((prevJokes) => {
      const updatedJokes = prevJokes.map((joke) =>
        joke.id === id ? { ...joke, locked: !joke.locked } : joke,
      );
      localStorage.setItem("jokes", JSON.stringify(updatedJokes));

      return updatedJokes;
    });
  };

  useEffect(() => {
    const storedJokes = localStorage.getItem("jokes");
    if (storedJokes) {
      setJokes(JSON.parse(storedJokes));
      setIsLoading(false);
    } else {
      getJokes();
    }
  }, [getJokes, setIsLoading]);

  return (
    <div className="JokeList">
      {!isLoading ? (
        <button onClick={getJokes} className="JokeList-getmore">
          Get New Jokes
        </button>
      ) : (
        ""
      )}
      {!isLoading ? (
        <button onClick={handleClear} className="JokeList-getmore">
          Clear Jokes/Votes
        </button>
      ) : (
        ""
      )}
      {!isLoading
        ? jokes.length > 0 &&
          jokes
            .sort((a, b) => b.votes - a.votes)
            .map((j) => (
              <JokeHook
                text={j.joke}
                key={j.id}
                id={j.id}
                votes={j.votes}
                vote={vote}
                locked={j.locked}
                toggleLock={toggleLock}
              />
            ))
        : ""}
    </div>
  );
}

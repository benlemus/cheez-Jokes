import "./Joke.css";

export default function JokeHook({
  text,
  vote,
  votes,
  id,
  locked,
  toggleLock,
}) {
  return (
    <div className="Joke">
      <div className="Joke-votearea">
        <button onClick={() => toggleLock(id)}>
          <i className={locked ? "fas fa-lock" : "fas fa-unlock"} />
        </button>
        <button onClick={() => vote(id, +1)}>
          <i className="fas fa-thumbs-up" />
        </button>

        <button onClick={() => vote(id, -1)}>
          <i className="fas fa-thumbs-down" />
        </button>

        {votes}
      </div>

      <div className="Joke-text">{text}</div>
    </div>
  );
}

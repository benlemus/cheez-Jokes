import { useState, useCallback } from "react";
import ShowJokes from "./ShowJokes";

export default function JokeListHook() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSetIsLoading = useCallback((value) => {
    setIsLoading(value);
  }, []);

  const loading = (
    <div className="loading">
      <i className="fas fa-4x fa-spinner fa-spin" />
    </div>
  );
  return (
    <>
      {isLoading && loading}
      <ShowJokes setIsLoading={handleSetIsLoading} isLoading={isLoading} />
    </>
  );
}

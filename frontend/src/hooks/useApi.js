import { useEffect, useState } from "react";

export function useApi(promiseFactory, deps = []) {
  const [data, setData]   = useState(null);
  const [loading, setL]   = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    setL(true);
    setError(null);

    promiseFactory()
      .then((res) => alive && setData(res.data))
      .catch((e) => alive && setError(e))
      .finally(() => alive && setL(false));

    return () => { alive = false; };
  }, deps);

  return { data, loading, error };
}

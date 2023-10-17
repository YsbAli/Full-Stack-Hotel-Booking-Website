import { useState } from "react";
import FadeLoader from "react-spinners/FadeLoader";

export default function Loading() {
  let [loading, setLoading] = useState(true);
  return (
    <FadeLoader
      color="#36d7b7"
      loading={loading}
      size={100}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  );
}

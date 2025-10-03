import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPeopleRequest, clearPeople } from "../store/people/peopleActions";
import { useTheme } from "../contexts/ThemeContext";

export default function Swapi() {
  const { theme } = useTheme();
  const [endpoint, setEndpoint] = useState("people/1");
  const { data, loading, error } = useSelector((state) => state.people);
  const dispatch = useDispatch();

  const getThemeClass = (lightClass, darkClass) =>
    theme === "light" ? lightClass : darkClass;

  const handleFetch = () => {
    if (!endpoint.trim()) return;
    dispatch(fetchPeopleRequest(endpoint));
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleFetch();
  };

  return (
    <div className={getThemeClass("d-flex flex-column min-vh-100 bg-white", "d-flex flex-column min-vh-100 bg-dark text-white")}>
      {/* Header */}
      <header className={getThemeClass("bg-white border-bottom shadow-sm p-3", "bg-dark border-bottom border-light shadow-sm p-3")}>
        <h1 className="h4 m-0">SWAPI</h1>
      </header>

      {/* Main */}
      <main className="flex-grow-1 d-flex flex-column p-3">
        <div className="container-fluid h-100 d-flex flex-column">
          {/* Input row */}
          <div className="input-group mb-3">
            <span className={getThemeClass("input-group-text bg-light", "input-group-text bg-secondary text-white")}>
              https://swapi.py4e.com/api/
            </span>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              onKeyDown={handleKey}
              className={getThemeClass("form-control", "form-control bg-secondary text-white border-light")}
              style={{ minWidth: 128 }}
              aria-label="endpoint"
            />
            <button
              onClick={handleFetch}
              className={getThemeClass("btn btn-outline-secondary", "btn btn-outline-light")}
            >
              Get info
            </button>
          </div>

          {/* Output area */}
          <div className={getThemeClass(
            "flex-grow-1 border rounded bg-white p-3 shadow-sm overflow-auto",
            "flex-grow-1 border rounded bg-secondary text-white p-3 shadow-sm overflow-auto"
          )}>
            {loading && <p className={getThemeClass("text-muted", "text-light")}>Loading...</p>}
            {error && <p className="text-danger">Error: {error}</p>}
            {!data && !loading && !error && <p className={getThemeClass("text-muted", "text-light")}>No data</p>}
            {data && (
              <pre className="m-0 small">{JSON.stringify(data, null, 2)}</pre>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={getThemeClass(
    "bg-white border-top p-3",
    "bg-dark border-top border-light p-3 text-white"
  )}>
    <div className="d-flex justify-content-start">
      <button
        onClick={() => dispatch(clearPeople())}
        className={getThemeClass("btn btn-warning fw-bold", "btn btn-outline-light fw-bold")}
      >
        Clear
      </button>
    </div>
  </footer>
    </div>
  );
}

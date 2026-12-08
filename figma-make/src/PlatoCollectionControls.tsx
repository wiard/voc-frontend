import { useState } from "react";
import type { Avatar } from "./plato-avatars";

const pageSize = 48;

export function usePunkPages(avatars: readonly Avatar[], searchable = avatars) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const number = query.trim().replace(/^punk\s*/iu, "").replace(/^#\s*/u, "");
  const name = /^\d{1,4}$/u.test(number) ? `Punk #${number.padStart(4, "0")}` : "";
  const filtered = query.trim() ? searchable.filter(avatar => avatar.name === name) : avatars;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);

  return {
    query,
    changeQuery(value: string) {
      setQuery(value);
      setPage(1);
    },
    page: currentPage,
    pageCount,
    setPage,
    resultCount: filtered.length,
    visible: filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
  };
}

type PunkPages = ReturnType<typeof usePunkPages>;

export function PunkNumberSearch({ results, id }: { results: PunkPages; id: string }) {
  return (
    <div className="plato-number-search">
      <label htmlFor={id}>Zoek op Punk-nummer</label>
      <div>
        <input id={id} type="search" value={results.query} placeholder="Bijvoorbeeld 0057"
          inputMode="search" onChange={event => results.changeQuery(event.target.value)} />
        {results.query && <button type="button" onClick={() => results.changeQuery("")}>Wis zoekterm</button>}
      </div>
      {results.query.trim() && (
        <p role="status">{results.resultCount ? "1 Punk gevonden" : "Geen Punk met dit nummer."}</p>
      )}
    </div>
  );
}

export function PunkPagination({ results, target }: { results: PunkPages; target: string }) {
  if (results.pageCount <= 1) return null;

  function navigate(page: number) {
    results.setPage(page);
    document.getElementById(target)?.focus();
  }

  return (
    <nav className="plato-pagination" aria-label="Paginering Punks">
      <button type="button" disabled={results.page === 1} onClick={() => navigate(results.page - 1)}>Vorige</button>
      <span role="status">Pagina {results.page} van {results.pageCount}</span>
      <button type="button" disabled={results.page === results.pageCount} onClick={() => navigate(results.page + 1)}>Volgende</button>
    </nav>
  );
}

function SearchPatient({
  searchName,
  setSearchName,
  searchDisease,
  setSearchDisease,
  searchPatients,
  resetSearch,
}) {
  return (
    <div>
      <h2>Search Patient</h2>

      <input
        placeholder="Name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
      />

      <input
        placeholder="Disease"
        value={searchDisease}
        onChange={(e) => setSearchDisease(e.target.value)}
      />

      <button onClick={searchPatients}>Search</button>
      <button onClick={resetSearch}>Reset</button>
    </div>
  );
}

export default SearchPatient;

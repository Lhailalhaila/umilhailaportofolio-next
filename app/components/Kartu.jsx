export default function Kartu({ judul, children }) {
  return (
    <div className="card">
      {judul && <h2>{judul}</h2>}
      {children}
    </div>
  );
}

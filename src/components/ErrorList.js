export default function ErrorList({ errors }) {
  if (!errors.length) return null;
  return (
    <div className="alert" role="alert">
      {errors.map((e) => <div key={e}>{e}</div>)}
    </div>
  );
}

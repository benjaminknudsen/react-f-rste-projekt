export default function User({ name, mail, image }){
  return (
    <div className="User-card">
    <img src={image} alt={name} />
      <h2>Hello {name}</h2>
      <p>Dette er din mail {mail} </p>
    </div>
  );
}

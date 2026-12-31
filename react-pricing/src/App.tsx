function Greeting() {
  const userName = "Swapna";
  return (
    <p>
      Welcome, {userName}. Today is {new Date().toLocaleDateString()}.
    </p>
  );
}
function App() {
  return (
    <main>
      <h1>Simple Pricing</h1>
      <Greeting />
      <Greeting />
    </main>
  );
}

export default App;

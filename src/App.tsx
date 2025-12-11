function App() {

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log(e.target)
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username:</label><br />
        <input className="border-2 border-[#228c31] rounded-md p-2" type="text" id="username" name="username" value="John" /><br />
        <label htmlFor="password">Password:</label><br />
        <input className="border-2 border-[#228c31] rounded-md p-2" type="password" id="password" name="password" /><br /><br />
        <input type="submit" value="Submit" />
      </form>
  </div>
  )
}

export default App
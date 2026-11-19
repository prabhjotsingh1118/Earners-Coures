import { useMemo, useState } from 'react'

function calculateTotalSum(numbers) {
  let sum = 0;

  for (let i = 0; i < 10000000; i++) {
    sum += i;
  }

  return sum;
}


function App() {
  const [count, setCount] = useState(0)

  const value = useMemo(() => {

    return calculateTotalSum()

  }, [count])


  return (
    <div>

      <p>Value : {count}</p>
      <button onClick={() => setCount((p) => p + 1)}>Click</button>

      <p>
        Total sum : {value}
      </p>

    </div>
  )
}

export default App













import React, { useState } from 'react';

function App() {
  // Counter holati
  const [count, setCount] = useState(0);

  // Hidden holati
  const [show, setShow] = useState(true);

  // InputChange holati
  const [text, setText] = useState('');

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      {/* COUNTER */}
      <h2>Counter</h2>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button onClick={() => setCount(count + 1)}>+</button>
      <p> {count}</p>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>-</button>
      </div>
      

      

   
      <h2>Show / Hidden</h2>
      <button onClick={() => setShow(!show)}>
        {show ? "Yashirish" : "Korsatish"}
      </button>
      {show && <p>Salom</p>}


    
      <h2> Input </h2>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Matn kiriting"
      />
      <p>text: {text}</p>
    </div>
  );
}

export default App;

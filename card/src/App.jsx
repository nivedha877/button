
import React from 'react';
import Button from './Button'; 
import Text from './text';
import Color from './color';
function App() {
  const handleClick = () => {
    alert('Button clicked');
  };
  return (
    <>
    <div>
      <h1>button</h1>
      <Button label="Click Me" textColor="blue" onClick={handleClick} />
      <Button label="Delete" textColor="red" />
    </div>

    <div>
      <Text text="text component." />

    </div>
    <div>
      <Color color="red" text="hi" />
      <Color color="blue" text="Nivedha"/>
      <Color color="green" text="Dharshana" />
    </div>
    </>
  );
}

export default App;

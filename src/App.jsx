
import './App.css'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

function App() {
  const [principle, setprinciple] = useState('')
  const [rate, setrate] = useState('')
  const [year, setyear] = useState('')
  const [intrest, setintrest] = useState('')

  // validation flags
  const [isPrinciple, setisPrinciple] = useState(true)
  const [isRate, setisRate] = useState(true)
  const [isYear, setisYear] = useState(true)

  const validate = (e) => {
    const value = e.target.value;
    const name = e.target.name;
   console.log(value);
   console.log(name);
   
   
    // only allow numbers
    const isValid = /^[0-9]*$/.test(value);

    if (name === "principle") {
      setprinciple(value);
      setisPrinciple(isValid);
    } else if (name === "rate") {
      setrate(value);
      setisRate(isValid);
    } else if (name === "year") {
      setyear(value);
      setisYear(isValid);
    }
  };

  const calculateInterest = () => {
    if (principle && rate && year) {
      const result = (principle * rate * year) / 100;
      setintrest(result);
    }
  };

  const reset = () => {
    setprinciple('');
    setrate('');
    setyear('');
    setintrest('');
    setisPrinciple(true);
    setisRate(true);
    setisYear(true);
  };

  return (
    <div className="vh-100 w-100 bg-dark d-flex justify-content-center align-items-center">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <div className="bg-light rounded p-5">
              <h1>Simple Interest</h1>
              <p>Calculate your simple interest easily</p>
              <div className="bg-warning d-flex justify-content-center align-items-center p-4 rounded mt-2">
                <h1>₹{intrest || 0}</h1>
              </div>

              <div className="mb-3 my-3">
                <TextField 
                  id="principle"
                  name="principle"
                  value={principle}
                  onChange={validate}
                  label="Principle Amount"
                  variant="outlined"
                  fullWidth
                />
                {!isPrinciple && <p className="text-danger">Invalid input</p>}
              </div>

              <div className="mb-3">
                <TextField 
                  id="rate"
                  name="rate"
                  value={rate}
                  onChange={validate}
                  label="Rate of Interest"
                  variant="outlined"
                  fullWidth
                />
                {!isRate && <p className="text-danger">Invalid input</p>}
              </div>

              <div className="mb-3">
                <TextField 
                  id="year"
                  name="year"
                  value={year}
                  onChange={validate}
                  label="Years"
                  variant="outlined"
                  fullWidth
                />
                {!isYear && <p className="text-danger">Invalid input</p>}
              </div>

              <div className="mb-3 d-flex justify-content-between">
                <Button 
                  variant="contained" 
                  style={{ width: '190px' }} 
                  color="success"
                  onClick={calculateInterest}
                >
                  Calculate
                </Button>
                <Button 
                  variant="outlined" 
                  style={{ width: '190px' }}
                  onClick={reset}
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App;

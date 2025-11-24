import { useState } from 'react';
import API from '../services/api';


function ScreeningForm() {
const [answers, setAnswers] = useState({});
const [result, setResult] = useState(null);


const questions = [
'Little interest or pleasure in doing things',
'Feeling down, depressed, or hopeless',
'Trouble falling or staying asleep',
'Feeling tired or having little energy'
];


const submit = async () => {
const res = await API.post('/screenings', { answers });
setResult(res.data);
};


return (
<div className="container mt-4">
<h3>Mental Health Screening (PHQ-9/GAD-7)</h3>
{questions.map((q, index) => (
<div key={index} className="mb-3">
<label>{q}</label>
<select className="form-select" onChange={(e) => setAnswers({
...answers,
[index]: e.target.value
})}>
<option value="0">Not at all</option>
<option value="1">Several days</option>
<option value="2">More than half the days</option>
<option value="3">Nearly every day</option>
</select>
</div>
))}
<button className="btn btn-success" onClick={submit}>Submit</button>


{result && (
<div className="alert alert-info mt-3">
<h5>Your Score: {result.score}</h5>
<p>{result.recommendation}</p>
</div>
)}
</div>
);
}


export default ScreeningForm;
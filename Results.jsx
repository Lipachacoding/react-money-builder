import { calculateInvestmentResults } from "../util/investment";

function Results({ userInput }) {
    const results = calculateInvestmentResults(userInput);
        
    return (
       <table>
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest Earned</th>
            </tr>
        </thead>

        <tbody>
            {results.map((yearData) => (
                <tr key={yearData.year}>
                    <td>{yearData.year}</td>
                    <td>£{yearData.valueEndOfYear.toFixed(2)}</td>
                    <td>£{yearData.interest.toFixed(2)}</td>
                </tr>
            ))}
        </tbody>
       </table>
    );
};

export default Results;
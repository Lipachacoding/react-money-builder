export function calculateInvestmentResults({
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration,
}) {
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let year = 1; year <= duration; year++) {
        const interestEarned =
        investmentValue * (expectedReturn / 100);

        investmentValue += interestEarned + annualInvestment;

        annualData.push({
            year,
            interest: interestEarned,
            valueEndOfYear: investmentValue,
            annualInvestment,
        });

        return annualData;
    }
}
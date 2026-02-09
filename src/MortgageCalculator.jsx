import { useState } from "react";
import MortgageForm from "./mortgageForm";
import ResultPanel from "./resultPanel";

const MortgageCalculator = () => {
  const [values, setValues] = useState({
    amount: "",
    interest: "",
    term: "",
  });

  const [errors, setErrors] = useState({});
  const [monthlyPayment, setMonthlyPayment] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (Number(values.amount) < 10000) {
      newErrors.amount = "El monto mínimo son $10.000";
    }

    if (Number(values.interest) > 15) {
      newErrors.interest = "La tasa es demasiado alta";
    }

    if (Number(values.term) > 30) {
      newErrors.term = "Máximo 30 años";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const P = Number(values.amount);
    const annualRate = Number(values.interest) / 100;
    const monthlyRate = annualRate / 12;
    const totalPayments = Number(values.term) * 12;

    let payment;

    if (monthlyRate === 0) {
      payment = P / totalPayments;
    } else {
      payment =
        P *
        (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
        (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }

    setMonthlyPayment(payment.toFixed(2));
  };

  return (
    <div>
      <MortgageForm
        values={values}
        setValues={setValues}
        errors={errors}
        onSubmit={handleSubmit}
      />

      <ResultPanel monthlyPayment={monthlyPayment} />
    </div>
  );
};

export default MortgageCalculator;

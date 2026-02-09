const ResultPanel = ({ monthlyPayment }) => {
  if (!monthlyPayment) {
    return <p>Completá el formulario para ver el resultado</p>;
  }

  return <h3>Cuota mensual: ${monthlyPayment}</h3>;
};

export default ResultPanel;

const MortgageForm = ({ values, setValues, errors, onSubmit }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <input
          type="number"
          placeholder="Monto"
          value={values.amount}
          onChange={(e) =>
            setValues({ ...values, amount: e.target.value })
          }
        />
        {errors.amount && <p style={{ color: "red" }}>{errors.amount}</p>}
      </div>

      <div>
        <input
          type="number"
          placeholder="Interés anual (%)"
          value={values.interest}
          onChange={(e) =>
            setValues({ ...values, interest: e.target.value })
          }
        />
        {errors.interest && <p style={{ color: "red" }}>{errors.interest}</p>}
      </div>

      <div>
        <input
          type="number"
          placeholder="Plazo (años)"
          value={values.term}
          onChange={(e) =>
            setValues({ ...values, term: e.target.value })
          }
        />
        {errors.term && <p style={{ color: "red" }}>{errors.term}</p>}
      </div>

      <button type="submit">Calcular</button>
    </form>
  );
};

export default MortgageForm;

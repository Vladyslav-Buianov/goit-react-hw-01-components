function TransactionHistory({transaction}) {

  return (
    <table className="transaction-history">
      <thead>
        <tr>
          <th>Type</th>
          <th>Amount</th>
          <th>Currency</th>
        </tr>
      </thead>

      <tbody>
        {transaction.map((transData) => {
        return (
          <tr key={transData.id}>
          <td>{transData.type}</td>
          <td>{transData.amount}</td>
          <td>{transData.currency}</td>
        </tr>
        )
      })}
      </tbody>
    </table>
  );
}

export default TransactionHistory;
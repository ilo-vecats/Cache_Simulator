export default function StepTable({ steps }) {
  if (!steps || !steps.length) return null

  return (
    <table>
      <thead>
        <tr>
          <th>Access</th>
          <th>Result</th>
          <th>Cache</th>
        </tr>
      </thead>
      <tbody>
        {steps.map((step, idx) => (
          <tr key={idx}>
            <td>{step.access}</td>
            <td>{step.result}</td>
            <td>[{step.cache.join(', ')}]</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
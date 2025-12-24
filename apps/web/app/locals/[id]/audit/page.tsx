export default function AuditPage() {
  return (
    <section className="card">
      <h1>Bitacora</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Accion</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Hoy</td>
            <td>DOC_UPLOAD</td>
            <td>Patente municipal</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default function NewPayment() {
  return (
    <div className="p-4 w-full max-w-full overflow-x-hidden">
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">💰</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Nuevo Pago
        </h3>
        <p className="text-gray-600">
          Funcionalidad en desarrollo
        </p>
      </div>
    </div>
  );
}

//  <div className="p-4">
//     <h2 className="text-lg font-semibold mb-4">
//       Registrar abono para {selectedCredit?.user.first_name}{" "}
//       {selectedCredit?.user.last_name}
//     </h2>
//     <div className="space-y-4">
//       <Input
//         placeholder="Monto del abono"
//         type="number"
//         onChange={(e) => setPaymentAmount(e.target.value)}
//       />
//       <Textarea
//         placeholder="Notas adicionales"
//         className="min-h-[100px]"
//         onChange={(e) => setPaymentNotes(e.target.value)}
//       />
//       <select
//         onChange={(e) => setPaymentType(e.target.value)}
//         className="w-full p-2 border rounded"
//       >
//         <option value="" disabled selected>
//           Selecciona el tipo de pago
//         </option>
//         <option value="cash">Efectivo</option>
//         <option value="transfer">Transferencia</option>
//         <option value="card">Tarjeta</option>
//       </select>
//       <Button
//         className="w-full"
//         onClick={async () => {
//           if (!selectedCredit || !paymentAmount || !paymentType) {
//             alert("Por favor ingresa todos los datos necesarios");
//             return;
//           }

//           if (parseFloat(paymentAmount) <= 0) {
//             alert("El monto debe ser mayor a 0");
//             return;
//           }
//           if (
//             parseFloat(paymentAmount) >
//             parseFloat(selectedCredit.pending_amount)
//           ) {
//             alert("El monto no puede exceder el saldo pendiente");
//             return;
//           }

//           try {
//             const response = await fetch(
//               `${process.env.NEXT_PUBLIC_API_URL}/fintech/transactions/`,
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   transaction_type: "income",
//                   description: paymentNotes,
//                   credit_uid: selectedCredit.uid,
//                   amount: parseFloat(paymentAmount),
//                   user_id: selectedCredit.user.id,
//                   category_name:
//                     selectedCredit.subcategory?.category_name,
//                   subcategory_name:
//                     selectedCredit.subcategory?.name,
//                   payment_type: paymentType,
//                 }),
//               }
//             );

//             if (response.ok) {
//               alert("Abono registrado exitosamente");
//               setMobileView("list");
//             } else {
//               const error = await response.json();
//               alert(
//                 `Error: ${
//                   error.detail || "No se pudo registrar el abono"
//                 }`
//               );
//             }
//           } catch (error) {
//             alert("Error en la conexión con el servidor");
//           }
//         }}
//       >
//         Registrar abono
//       </Button>
//     </div>
//   </div>

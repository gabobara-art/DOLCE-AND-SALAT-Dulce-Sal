
import React, { useState } from 'react';

export default function App() {
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxgF4WwvC1Z7qmubYMqb1x0LZl02-opgHPWB4pAJozWRvSc3zq3Y6B-oks6ThmJZSerMQ/exec';
  const [form, setForm] = useState({ name: '', phone: '', tipoPastel: '', tamano: '', fechaEntrega: '' });
  const [message, setMessage] = useState(null);

  function handleChange(e) { const {name, value}=e.target; setForm(prev => ({...prev,[name]:value})); }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(SCRIPT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const json = await res.json();
      if(json.status==='success'){ setMessage('Pedido enviado!'); setForm({ name:'', phone:'', tipoPastel:'', tamano:'', fechaEntrega:'' }); }
      else setMessage('Error al enviar');
    } catch(err){ setMessage('Error de red'); }
  }

  return (
    <div className="p-6 bg-yellow-50 min-h-screen flex justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">Dolce & Salat</h1>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre*" className="w-full p-2 border rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono*" className="w-full p-2 border rounded" />
        <input name="tipoPastel" value={form.tipoPastel} onChange={handleChange} placeholder="Tipo de pastel*" className="w-full p-2 border rounded" />
        <input name="tamano" value={form.tamano} onChange={handleChange} placeholder="Tamaño*" className="w-full p-2 border rounded" />
        <input name="fechaEntrega" value={form.fechaEntrega} onChange={handleChange} type="date" className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-pink-400 text-white p-2 rounded font-bold">{message ? message : 'Enviar pedido'}</button>
      </form>
    </div>
  );
}

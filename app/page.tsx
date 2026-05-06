'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [messaggio, setMessaggio] = useState('')
  const [tipo, setTipo] = useState<'successo' | 'errore' | ''>('')

  function verifica() {
    if (!email) return

    if (email === 'giautilizzato@gmail.com') {
      setTipo('errore')
      setMessaggio('Stato: utilizzato')
    } else {
      setTipo('successo')
      setMessaggio('Sconto disponibile')
    }
  }

  function utilizza() {
    if (!email) return

    setTipo('successo')
    setMessaggio('Codice utilizzato con successo')
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white border border-zinc-200 shadow-xl rounded-3xl p-8 space-y-5">

        <h1 className="text-3xl font-bold text-center text-black">
          Verifica codice
        </h1>

        <input
          type="email"
          placeholder="Inserisci email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-xl border border-zinc-300 outline-none text-black"
        />

        <div className="grid grid-cols-2 gap-3">

          <button
            onClick={verifica}
            className="bg-sky-500 hover:bg-sky-600 transition text-white font-bold p-4 rounded-xl"
          >
            Verifica
          </button>

          <button
            onClick={utilizza}
            className="bg-green-500 hover:bg-green-600 transition text-white font-bold p-4 rounded-xl"
          >
            Utilizza
          </button>

        </div>

        {messaggio && (
          <div
            className={`p-4 rounded-xl text-center font-bold text-white ${
              tipo === 'successo'
                ? 'bg-green-500'
                : 'bg-red-500'
            }`}
          >
            {messaggio}
          </div>
        )}

      </div>

    </main>
  )
}
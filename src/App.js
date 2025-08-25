import { useState, useEffect } from 'react';
import NoteForm from './NoteForm';
import NoteList from './NoteList'
import './App.css';

function App() {
  const[beleske, setBeleske] = useState(() => {
    return JSON.parse(localStorage.getItem("beleske")) || [];
  })

  const [pretraga, setPretraga] = useState("");

  useEffect(() => {
    localStorage.setItem("beleske", JSON.stringify(beleske));
  }, [beleske])

  const dodajBelesku = (text, boja) => {
    const novaBeleska = {
      id: Date.now(), text, boja, pinned: false,
    };
    setBeleske((prev) => [...prev, novaBeleska]);
  }

  const obrisiBelesku = (id) => {
    setBeleske((prev) => prev.filter((n) => n.id !== id));
  }

  const obrisiSve = () => {
    setBeleske([]);
  }

  const oznaceno = (id) => {
    setBeleske((prev) => prev.map((n) => n.id === id ? { ...n, pinned: !n.pinned} : n));
  }

  const [samoPinovane, setSamoPinovane] = useState(false);

  const [stranica, setStranica] = useState(1);
  const beleskePoStranici = 10;
  const pocetak = (stranica - 1) * beleskePoStranici;
  const kraj = pocetak + beleskePoStranici;
  const prikazaneBeleske = beleske.slice(pocetak, kraj);

  const [prikazano, setPrikazano] = useState(10); // početno 10 beleški
  const korak = 10; // koliko beleški dodajemo pri scrollu
  

  return (
  <div className='app'>
    <h1>Notes app</h1>
    <p>Ukupno beleski: {beleske.length}</p>
    <NoteForm onAddNote={dodajBelesku}/>
    <input
    type='text'
    placeholder='Pretrazi beleske...'
    value={pretraga}
    onChange={(e) => setPretraga(e.target.value)}
    />
    <label style={{ display: "block", margin: "10px 0" }}>
    <input 
      type="checkbox" 
      checked={samoPinovane} 
      onChange={() => setSamoPinovane(prev => !prev)} 
    />
    Prikaži samo pinovane
    </label>
    <button onClick={obrisiSve}>Obrisi sve beleske</button>
    <NoteList 
      beleske={prikazaneBeleske}
      obrisi={obrisiBelesku}
      oznaci={oznaceno}
      search={pretraga}
      samoPinovane={samoPinovane} 
    />
    <div className='stranice-beleski'>
      <button 
        onClick={() => setStranica(prev => Math.max(prev - 1, 1))}
        disabled={stranica === 1}
      >
      Prethodna
      </button>

      <span style={{ margin: "0 10px" }}>
         Stranica {stranica} od {Math.ceil(beleske.length / beleskePoStranici)}
      </span>

      <button 
        onClick={() => setStranica(prev => prev + 1)}
        disabled={stranica * beleskePoStranici >= beleske.length}
      >
      Sledeća
      </button>
   </div>
    

  </div>
  );
}

export default App;

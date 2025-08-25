import { useState } from "react";
import './App.css';

function NoteItem ({ beleska, obrisi, oznaci}) {
    const [editing, setEditing] = useState(false);
    const [novoTekst, setNovoTekst] = useState(beleska.text);

    const saveEdit = () => {
      if (novoTekst.trim() === "") return;
      beleska.text = novoTekst; // izmeni tekst u objektu
      setEditing(false);
    };

    return (
        <div className="note" data-color={beleska.boja}>
            {editing ? (
            <input
              type="text"
              value={novoTekst}
              onChange={(e) => setNovoTekst(e.target.value)}
              onKeyDown={(e) => { if(e.key === "Enter") saveEdit(); }}
              style={{ color: beleska.boja || '#333' }}
            />
            ) : (
             <p style={{ color: beleska.boja || '#333' }}>{beleska.text}</p>
            )}
            <button className="pin-btn" onClick={() => oznaci(beleska.id)}>
                {beleska.pinned ? "Unpin" : "Pin"}
            </button>
            {editing ? (
              <button className="save-btn" onClick={saveEdit}>Save</button>
            ) : (
              <button className="edid-btn" onClick={() => setEditing(true)}>Edit</button>
            )}
            <button className="delete-btn" onClick={() => obrisi(beleska.id)}>Obrisi</button>

        </div>
    )
}

export default NoteItem;
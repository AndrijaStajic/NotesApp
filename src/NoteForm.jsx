import { useState } from "react";
import './App.css';

function NoteForm ({onAddNote}) {
    const [text, setText] = useState("");
    const [boja, setBoja] = useState("yellow");

    const Submit = (e) => {
        e.preventDefault();
        if (text.trim() === "") return;
        onAddNote(text, boja);
        setText("");
    }

    return (
        <form onSubmit={Submit} style={{marginBottom: "20px"}}>
            <input
            className="imput1"
              type="text"
              placeholder="Upisi belesku..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ color: boja }}
            />
            <input
            className="imput2"
              type="color"
              value={boja}
              onChange={(e) => setBoja(e.target.value)}
            />
            <button className="submit-btn" type="submit">Dodaj belesku</button>

        </form>
    )
}

export default NoteForm;
import NoteItem from "./NoteItem";
import './App.css';

function NoteList({beleske, obrisi, oznaci, search, samoPinovane}) {
    const sortiraneBeleske = [...beleske]
    .sort((a, b) => b.pinned - a.pinned)
    .filter((b) => b.text.toLowerCase().includes(search.toLowerCase()))
    .filter((b) => !samoPinovane || b.pinned);

    return (
        <div className="note-list">
            {sortiraneBeleske.map((beleska) => (
                <NoteItem
                  key={beleska.id}
                  beleska={beleska}
                  obrisi={obrisi}
                  oznaci={oznaci}
                />
            ))}
        </div>
    )
}

export default NoteList;
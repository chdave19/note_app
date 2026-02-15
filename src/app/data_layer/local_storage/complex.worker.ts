/// <reference lib="webworker" />

import { Note } from "../database_utils";
let postId = 0
let notes: Note[] = []
addEventListener('message', ({ data }) => {
  runNoteHeavySearch(data)
});

function runNoteHeavySearch(data: any){
  if(data.type == "init"){
    notes = data.notes
  }
  if(data.type == "search"){
    const modifiedQuery = data.query.toLowerCase().trim()
    const queryId = ++postId
    if(modifiedQuery == "") {
          postMessage([])
            return
    }
    const filteredNotes = notes.filter(note =>{
            if(typeof note.title != "string" || typeof note.content != "string") return false
            const didNoteMatch = note.title.toLowerCase().includes(modifiedQuery) || note.content.toLowerCase().includes(modifiedQuery)
            return didNoteMatch
        })
    if(queryId == postId)
        postMessage(filteredNotes)    
  }        
}

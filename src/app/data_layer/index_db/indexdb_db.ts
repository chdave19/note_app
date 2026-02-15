import { Injectable } from "@angular/core";
import { INoteDatabase, Note } from "../database_utils";
import { NOTE_DATABASE_KEY } from "../local_storage/local_storage_db";
import { BehaviorSubject } from "rxjs";

@Injectable({providedIn: 'root'})
export class IndexDbDatabase implements INoteDatabase{
    private databaseRequest: IDBOpenDBRequest
    private databaseConnection: IDBDatabase | null = null
    notesFlow: BehaviorSubject<Note[]> = new BehaviorSubject<Note[]>([]);
    searchNoteFlow: BehaviorSubject<Note[]> = new BehaviorSubject<Note[]>([])

    constructor(){
        //indexedDB.deleteDatabase(NOTE_DATABASE_KEY)
        this.databaseRequest = indexedDB.open(NOTE_DATABASE_KEY, 1)
        this.databaseRequest.onupgradeneeded =(event)=>{
            console.log("upgrade needed")
            //create the notes object store if it doesn't exist
            const db = this.databaseRequest.result
            if(!db.objectStoreNames.contains("notes")){
                db.createObjectStore("notes", {keyPath: 'id'})
            }
        }
        this.databaseRequest.onsuccess = ()=>{
            this.databaseConnection = this.databaseRequest.result
            console.log("db configured successfully")
            // for(let i = 0; i<10; i++){
            //     this.addNewNote({id: crypto.randomUUID(), content: "My note is ready", title: "Note title"})
            // }
            this.refreshNotesDb()
        }
        
    }


    refreshNotesDb(){
        const dbTransaction = this.databaseConnection?.transaction("notes", "readonly")
        const noteObjectStore = dbTransaction?.objectStore("notes")
        const notes = noteObjectStore?.getAll()
        if(notes != null){
            notes.onsuccess = (e)=>{
                const notesAvailable = notes.result
                this.notesFlow.next(notesAvailable)
            }
        }
    }

    addNewNote(note: Note): void {
        const dbTransaction = this.databaseConnection?.transaction("notes", "readwrite")
        dbTransaction?.objectStore("notes").add(note)
    }
    updateNote(updatedNote: Note): boolean {
        const dbTransaction = this.databaseConnection?.transaction("notes", "readwrite")
        const noteObjectStore = dbTransaction?.objectStore("notes")
        noteObjectStore?.put(updatedNote)

        return true
    }
    deleteNote(noteId: string): boolean {
        throw new Error("Method not implemented.");
    }
    deleteAllNotes(): void {
        throw new Error("Method not implemented.");
    }
    getSizeOfData(): number {
        return 0
    }
    searchForNote(query: string) {
        throw new Error("Method not implemented.");
    }

}
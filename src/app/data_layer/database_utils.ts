import { BehaviorSubject } from "rxjs"

export interface Note{
    id: string | number
    lastModified?: string | null
    dateCreated?: string | null
    content?: string | null
    title?: string | null
    shouldBePrivate?: Boolean | null,
    colorTheme?: string
}

export interface INoteDatabase{
    refreshNotesDb(): void
    addNewNote(note: Note): void
    updateNote(updatedNote: Note): boolean
    deleteNote(noteId: string): boolean
    deleteAllNotes(): void
    notesFlow: BehaviorSubject<Note[]>
    searchNoteFlow: BehaviorSubject<Note[]>
    getSizeOfData(): number
    searchForNote(query: string): void
}

export const getCurrentTime = ():string=>{
    return new Date().toLocaleString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
}
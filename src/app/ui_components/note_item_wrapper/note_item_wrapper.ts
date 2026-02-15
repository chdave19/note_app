import { Component, DestroyRef, Inject, OnChanges, signal, SimpleChanges, WritableSignal } from "@angular/core";
import { NoteItem } from "../note_item/note_item";
import { INoteDatabase, Note } from "../../data_layer/database_utils";
import { NOTE_DATABASE } from "../../app.config";
import { BehaviorSubject, filter, map, Subscription } from "rxjs";

@Component({
    selector: 'note-item-wrapper',
    imports: [NoteItem],
    templateUrl: './note_item_wrapper.html'
})
export class NoteItemWrapper implements OnChanges{
    private readonly database: INoteDatabase
    notesFlowSub: Subscription
    notes = signal<Note[]>([])
    noteDeleted = signal(false)
    animateList = signal(false)
    constructor(@Inject(NOTE_DATABASE) database: INoteDatabase, destroyRef: DestroyRef){
        this.notesFlowSub = database.notesFlow.subscribe(notes => {
            this.notes.set(notes)
            // setTimeout(()=>{
            //     database.deleteNote(notes[0].id as string)
            // }, 3000)
        })
        this.database = database
    }
    ngOnChanges(changes: SimpleChanges): void {
       // console.log(changes)
    }

    
}
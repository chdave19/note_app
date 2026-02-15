import { AfterViewInit, Component, computed, Inject, input, model, signal } from "@angular/core";
import { INoteDatabase, Note } from "../../data_layer/database_utils";
import { NOTE_DATABASE } from "../../app.config";


@Component({
    selector: "note-item",
    templateUrl: "./note_item.html",
})
export class NoteItem implements AfterViewInit {
    private readonly TIME_BEFORE_DESTROY_MS = 1200
    isDeleted = signal(false)
    activateDeleteDialog = model<boolean>()
    note = input.required<Readonly<Note>>()
    noteIndex = input<number>()
    initials = computed(()=> this.note().title?.slice(0,2).toUpperCase())
    database: INoteDatabase
    allowAnimatedMove = model(false)
    displayNone = signal(false)

    constructor(@Inject(NOTE_DATABASE) database: INoteDatabase){
       this.database = database
    }
    ngAfterViewInit(): void {
        
    }

    deleteNote(id: string | number){
        if(typeof id == "string"){
            this.isDeleted.set(true)
            this.activateDeleteDialog.set(true)
            setTimeout(()=>{
                this.allowAnimatedMove.set(true)
                this.displayNone.set(true)
            }, this.TIME_BEFORE_DESTROY_MS - 1000)
            setTimeout(()=>{
                this.activateDeleteDialog.set(false)
                this.database.deleteNote(id)
                this.allowAnimatedMove.set(false)
            }, this.TIME_BEFORE_DESTROY_MS)
        }    
    }
    
}

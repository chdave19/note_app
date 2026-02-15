import { Component, computed, Inject, OnInit, signal } from "@angular/core";
import { NOTE_DATABASE } from "../../app.config";
import { INoteDatabase, Note } from "../../data_layer/database_utils";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { BehaviorSubject, debounce, debounceTime, distinctUntilChanged, Observable, Subscription, switchMap } from "rxjs";
import { NoteItem } from "../note_item/note_item";

@Component({
    selector: 'top_bar_items',
    templateUrl: './top_bar_items.html',
    imports: [NoteItem, ReactiveFormsModule]
})
export class TopBarItem implements OnInit{
    database: INoteDatabase
    searchScreenIsVisible = signal(false)
    notes = signal<Note[]>([])
    searchNoteFlowSubscription: Subscription
    query = new FormControl("")
    isSearching = signal(false)

    constructor(@Inject(NOTE_DATABASE) database: INoteDatabase){
        this.database = database
        this.searchNoteFlowSubscription = database
        .searchNoteFlow
        .subscribe(notes => {
            this.isSearching.set(false)
            this.notes.set(notes)
        })
    }
    ngOnInit(): void {
        this.query
        .valueChanges
        .pipe(
            debounceTime(500),
            distinctUntilChanged(),
        )
        .subscribe(query => {
            if(query == "") this.isSearching.set(false)
                else this.isSearching.set(true)
            this.database.searchForNote(query ?? "")
        })
    }
    
    displaySearchScreen(shouldDisplay: boolean){
        this.searchScreenIsVisible.set(shouldDisplay)
        if(!shouldDisplay){
            this.query.setValue("")
        }
    }
}
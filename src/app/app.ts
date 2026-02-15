import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocalStorageDatabase } from './data_layer/local_storage/local_storage_db';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInput, MatInputModule } from '@angular/material/input';
import { NoteItemWrapper } from './ui_components/note_item_wrapper/note_item_wrapper';
import { NoteView } from './ui_components/note_view/note_view';
import { TopBarItem } from './ui_components/top_bar_items/top_bar_items';
import { IndexDbDatabase } from './data_layer/index_db/indexdb_db';
import { BehaviorSubject, Observable, Subscriber } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    MatInputModule,
    NoteItemWrapper,
    NoteView,
    TopBarItem
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  

  // addNewNote(){
  //   const note: Note = {
  //     id: crypto.randomUUID(),
  //     lastModified: getCurrentTime(),
  //     dateCreated: getCurrentTime(),
  //     content: this.content.value,
  //     title: this.title.value,
  //     shouldBePrivate: false
  //   }
  //   this.database.addNewNote(note)
  // }
  // deleteAllNotes(){
  //   this.database.deleteAllNotes()
  // }
}

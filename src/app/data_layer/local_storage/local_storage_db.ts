import { Injectable } from "@angular/core";
import { getCurrentTime, INoteDatabase, Note } from "../database_utils";
import { BehaviorSubject } from "rxjs";


@Injectable({ providedIn: 'root' })
export class LocalStorageDatabase implements INoteDatabase{
    searchNoteFlow: BehaviorSubject<Note[]> = new BehaviorSubject<Note[]>([])
    notesFlow: BehaviorSubject<Note[]> = new BehaviorSubject<Note[]>([]);
    private readonly worker?: Worker

    constructor(){
                const randColors = ["red", "blue", "yellow", "magenta", "cyan", "green", "pink", "orange"]
        let realisticNotes: Note[] = [
  {id: Math.random().toString(), title: "Grocery List", content: "Oat milk, avocados, sourdough bread, coffee beans (dark roast), and those sea salt chocolates." },
  {id: Math.random().toString(), title: "Project Alpha Brainstorm", content: "Need to look into the new API documentation. The current bottleneck is definitely the authentication middleware." },
  {id: Math.random().toString(), title: "Gift Ideas for Mom", content: "That linen scarf she liked in the window last week, or maybe a digital photo frame pre-loaded with family photos." },
  {id: Math.random().toString(), title: "Meeting Notes - Feb 10", content: "Discussed the Q1 roadmap. Sarah mentioned we need to pivot the marketing strategy for the European launch." },
  {id: Math.random().toString(), title: "Workout Routine", content: "Monday: Upper Body/Core. Wednesday: Leg Day. Friday: Cardio and Mobility. Don't skip stretching!" },
  {id: Math.random().toString(), title: "Book Recommendations", content: "The Seven Husbands of Evelyn Hugo, Project Hail Mary, and maybe re-read Dune before the next movie." },
  {id: Math.random().toString(), title: "Recipe: 15-Min Pasta", content: "Garlic, olive oil, red pepper flakes, lemon zest, and a ton of parmesan. Use the pasta water for the sauce!" },
  {id: Math.random().toString(), title: "Vacation Research", content: "Check flights to Tokyo for October. Look into the Japan Rail Pass changes. Book the Ryokan in Kyoto early." },
  {id: Math.random().toString(), title: "Car Maintenance", content: "Oil change due at 45k miles. Also, the squeak in the front left brake is getting annoying." },
  {id: Math.random().toString(), title: "Side Project Idea", content: "An app that tracks the specific location of every great taco truck I find. Call it 'TacoTracker'?" },
  {id: Math.random().toString(), title: "Great Quotes", content: "'The best time to plant a tree was 20 years ago. The second best time is now.' - Chinese Proverb" },
  {id: Math.random().toString(), title: "Work Password Hint", content: "The name of my first pet + the year I moved to this city. Don't forget the exclamation mark." },
  {id: Math.random().toString(), title: "Movies to Watch", content: "Everything Everywhere All At Once, The Banshees of Inisherin, and that new documentary on Netflix about fungi." },
  {id: Math.random().toString(), title: "Dermatologist Appt", content: "Address: 452 Medical Plaza, Suite 302. Bring insurance card and list of current skincare products." },
  {id: Math.random().toString(), title: "Home Improvement", content: "Paint the guest bedroom 'Sage Green'. Fix the leaky faucet in the downstairs bathroom." },
  {id: Math.random().toString(), title: "Programming Tips", content: "Always use descriptive variable names. Remember that premature optimization is the root of all evil." },
  {id: Math.random().toString(), title: "Wine Tasting Notes", content: "2019 Pinot Noir. Notes of cherry and earth. Very smooth finish. Pairs well with the mushroom risotto." },
  {id: Math.random().toString(), title: "Vet Instructions", content: "Give Cooper 1 pill with breakfast for the next 7 days. Watch for any lethargy or loss of appetite." },
  {id: Math.random().toString(), title: "Daily Affirmations", content: "I am capable of handling whatever this day brings. Progress over perfection." },
  {id: Math.random().toString(), title: "Podcast Episodes", content: "Huberman Lab on sleep hygiene, and the Daily episode about the new AI developments." },
  {id: Math.random().toString(), title: "Packing List (Ski Trip)", content: "Thermal layers, goggles, gloves, hand warmers, wool socks, and sunscreen (snow glare is real)." },
  {id: Math.random().toString(), title: "Dream Journal", content: "I was flying over a city made of glass, but I couldn't find my shoes anywhere. Very weird vibe." },
  {id: Math.random().toString(), title: "Guitar Chords to Learn", content: "F Major (the barre chord version), B7, and that transition in the bridge of 'Blackbird'." },
  {id: Math.random().toString(), title: "Garden Plan", content: "Plant the tomatoes in the sunniest corner. Marigolds in between to keep the pests away." },
  {id: Math.random().toString(), title: "Office Supplies Needed", content: "Sticky notes, black ink pens (0.5mm), a new desk mat, and maybe a second monitor." },
  {id: Math.random().toString(), title: "Budgeting Goals", content: "Aim to save an extra 15% this month by cutting back on eating out. Put it toward the emergency fund." },
  {id: Math.random().toString(), title: "Restaurant Wishlist", content: "The Sushi place on 5th, that new Ramen shop in the North End, and the French bakery near the park." },
  {id: Math.random().toString(), title: "Wi-Fi Password", content: "SuperSecretNetwork_2024! (Written here because I always forget the capitalization)." },
  {id: Math.random().toString(), title: "Coding Challenge", content: "Try to solve the 'Two Sum' problem in O(n) time. Focus on using a Hash Map." },
  {id: Math.random().toString(), title: "End of Year Review", content: "Reflect on career growth. What did I learn? What do I want to change for next year?" }
];
  realisticNotes = [...realisticNotes,...realisticNotes,...realisticNotes].map(value => {
    return {...value, id: Math.random().toString(), colorTheme: randColors[Math.floor(Math.random()*randColors.length)]}
  })
  realisticNotes.forEach(note => this.addNewNote(note))
     if(typeof Worker != "undefined"){
            this.worker = new Worker(new URL('./complex.worker', import.meta.url))
            this.worker.onmessage = ({data}) => {
                this.searchNoteFlow.next(data)
            }
       }
       this.refreshNotesDb() 
    }

    searchForNote(query: string){
        this.worker?.postMessage({query, type: "search"})
    }

    getSizeOfData(): number {
        const dataset = this.notesFlow.value
        let allDataInString = ""
        dataset.forEach((note)=>{
            allDataInString += JSON.stringify(note)
        })
        const datasetSizeByte = new TextEncoder().encode(allDataInString).length
        return datasetSizeByte / 1024.0
    }

    public refreshNotesDb(){
        const noteDataStr = localStorage.getItem(NOTE_DATABASE_KEY)
        if(typeof noteDataStr == "string"){
            const notesData: DatabaseStructure = <DatabaseStructure>JSON.parse(noteDataStr);
            this.notesFlow.next(notesData.notes)
            this.worker?.postMessage({type: "init", notes: this.notesFlow.value})
        }else{
            this.notesFlow.next([])
            this.worker?.postMessage({type: "init", notes: []})
        }
    }

    public addNewNote(note: Note){
        const notesContainer = this.notesFlow.value ?? [] //gets the array storing all the notes
        notesContainer.push(note) //push the new note to the container
        const newUpdatedDatabase: DatabaseStructure = { //creates a new database wrapper 
            lastModified: getCurrentTime(),
            notes: notesContainer
        }
        const serializedNotesData = JSON.stringify(newUpdatedDatabase) //serialize the database wrapper to make it valid for localstorage
        localStorage.setItem(NOTE_DATABASE_KEY, serializedNotesData)
        this.refreshNotesDb() //Manual refresh
    }

    public updateNote(updatedNote: Note): boolean{
        const allNotes = this.notesFlow.value
        if(allNotes == null)
            return false
        else{
            const oldNoteIndex = allNotes.findIndex((oldNote)=> oldNote.id == updatedNote.id)
            if(oldNoteIndex == -1) return false
            allNotes[oldNoteIndex] = updatedNote
            const newUpdatedDatabase: DatabaseStructure = {
            lastModified: getCurrentTime(),
            notes: allNotes
            }
            const serializedDatabase = JSON.stringify(newUpdatedDatabase)
            localStorage.setItem(NOTE_DATABASE_KEY, serializedDatabase)
            this.refreshNotesDb()
            return true
        }
    }

    public deleteNote(noteId: string): boolean{
        console.log("deleted", this.notesFlow.value.length)
        const allNotes = this.notesFlow.value
        if(allNotes == null){
            return false
        }else{
            const filteredNotes = allNotes.filter(note => note.id != noteId)
            const newUpdatedDatabase: DatabaseStructure = {
                lastModified: getCurrentTime(),
                notes: filteredNotes
            }
            //if(filteredNotes.length == allNotes.length) return false //it means the note's key wasn't found or does not exist
            localStorage.setItem(NOTE_DATABASE_KEY, JSON.stringify(newUpdatedDatabase))
            this.refreshNotesDb()
            console.log("deleted", this.notesFlow.value.length)
            return true
        }
    }
    
    public deleteAllNotes(){
        localStorage.removeItem(NOTE_DATABASE_KEY)
        this.refreshNotesDb()
    }
}

interface DatabaseStructure{
    lastModified: string
    notes: Array<Note>
}

export const NOTE_DATABASE_KEY = "notes"






//         this.deleteAllNotes()
//         const randColors = ["red", "blue", "yellow", "magenta", "cyan", "green", "pink", "orange"]
//         let realisticNotes: Note[] = [
//   {id: Math.random().toString(), title: "Grocery List", content: "Oat milk, avocados, sourdough bread, coffee beans (dark roast), and those sea salt chocolates." },
//   {id: Math.random().toString(), title: "Project Alpha Brainstorm", content: "Need to look into the new API documentation. The current bottleneck is definitely the authentication middleware." },
//   {id: Math.random().toString(), title: "Gift Ideas for Mom", content: "That linen scarf she liked in the window last week, or maybe a digital photo frame pre-loaded with family photos." },
//   {id: Math.random().toString(), title: "Meeting Notes - Feb 10", content: "Discussed the Q1 roadmap. Sarah mentioned we need to pivot the marketing strategy for the European launch." },
//   {id: Math.random().toString(), title: "Workout Routine", content: "Monday: Upper Body/Core. Wednesday: Leg Day. Friday: Cardio and Mobility. Don't skip stretching!" },
//   {id: Math.random().toString(), title: "Book Recommendations", content: "The Seven Husbands of Evelyn Hugo, Project Hail Mary, and maybe re-read Dune before the next movie." },
//   {id: Math.random().toString(), title: "Recipe: 15-Min Pasta", content: "Garlic, olive oil, red pepper flakes, lemon zest, and a ton of parmesan. Use the pasta water for the sauce!" },
//   {id: Math.random().toString(), title: "Vacation Research", content: "Check flights to Tokyo for October. Look into the Japan Rail Pass changes. Book the Ryokan in Kyoto early." },
//   {id: Math.random().toString(), title: "Car Maintenance", content: "Oil change due at 45k miles. Also, the squeak in the front left brake is getting annoying." },
//   {id: Math.random().toString(), title: "Side Project Idea", content: "An app that tracks the specific location of every great taco truck I find. Call it 'TacoTracker'?" },
//   {id: Math.random().toString(), title: "Great Quotes", content: "'The best time to plant a tree was 20 years ago. The second best time is now.' - Chinese Proverb" },
//   {id: Math.random().toString(), title: "Work Password Hint", content: "The name of my first pet + the year I moved to this city. Don't forget the exclamation mark." },
//   {id: Math.random().toString(), title: "Movies to Watch", content: "Everything Everywhere All At Once, The Banshees of Inisherin, and that new documentary on Netflix about fungi." },
//   {id: Math.random().toString(), title: "Dermatologist Appt", content: "Address: 452 Medical Plaza, Suite 302. Bring insurance card and list of current skincare products." },
//   {id: Math.random().toString(), title: "Home Improvement", content: "Paint the guest bedroom 'Sage Green'. Fix the leaky faucet in the downstairs bathroom." },
//   {id: Math.random().toString(), title: "Programming Tips", content: "Always use descriptive variable names. Remember that premature optimization is the root of all evil." },
//   {id: Math.random().toString(), title: "Wine Tasting Notes", content: "2019 Pinot Noir. Notes of cherry and earth. Very smooth finish. Pairs well with the mushroom risotto." },
//   {id: Math.random().toString(), title: "Vet Instructions", content: "Give Cooper 1 pill with breakfast for the next 7 days. Watch for any lethargy or loss of appetite." },
//   {id: Math.random().toString(), title: "Daily Affirmations", content: "I am capable of handling whatever this day brings. Progress over perfection." },
//   {id: Math.random().toString(), title: "Podcast Episodes", content: "Huberman Lab on sleep hygiene, and the Daily episode about the new AI developments." },
//   {id: Math.random().toString(), title: "Packing List (Ski Trip)", content: "Thermal layers, goggles, gloves, hand warmers, wool socks, and sunscreen (snow glare is real)." },
//   {id: Math.random().toString(), title: "Dream Journal", content: "I was flying over a city made of glass, but I couldn't find my shoes anywhere. Very weird vibe." },
//   {id: Math.random().toString(), title: "Guitar Chords to Learn", content: "F Major (the barre chord version), B7, and that transition in the bridge of 'Blackbird'." },
//   {id: Math.random().toString(), title: "Garden Plan", content: "Plant the tomatoes in the sunniest corner. Marigolds in between to keep the pests away." },
//   {id: Math.random().toString(), title: "Office Supplies Needed", content: "Sticky notes, black ink pens (0.5mm), a new desk mat, and maybe a second monitor." },
//   {id: Math.random().toString(), title: "Budgeting Goals", content: "Aim to save an extra 15% this month by cutting back on eating out. Put it toward the emergency fund." },
//   {id: Math.random().toString(), title: "Restaurant Wishlist", content: "The Sushi place on 5th, that new Ramen shop in the North End, and the French bakery near the park." },
//   {id: Math.random().toString(), title: "Wi-Fi Password", content: "SuperSecretNetwork_2024! (Written here because I always forget the capitalization)." },
//   {id: Math.random().toString(), title: "Coding Challenge", content: "Try to solve the 'Two Sum' problem in O(n) time. Focus on using a Hash Map." },
//   {id: Math.random().toString(), title: "End of Year Review", content: "Reflect on career growth. What did I learn? What do I want to change for next year?" }
// ];
//   realisticNotes = [...realisticNotes,...realisticNotes,...realisticNotes].map(value => {
//     return {...value, id: Math.random().toString(), colorTheme: randColors[Math.floor(Math.random()*randColors.length)]}
//   })
//   realisticNotes.forEach(note => this.addNewNote(note))
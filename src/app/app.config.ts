import { ApplicationConfig, InjectionToken, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { INoteDatabase } from './data_layer/database_utils';
import { IndexDbDatabase } from './data_layer/index_db/indexdb_db';
import { LocalStorageDatabase } from './data_layer/local_storage/local_storage_db';

export const NOTE_DATABASE =
  new InjectionToken<INoteDatabase>('NOTE_DATABASE');
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
    provide: NOTE_DATABASE,
    useClass: LocalStorageDatabase
  }
  ]
};

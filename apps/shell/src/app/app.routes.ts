import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';
import { ReactWrapperComponent } from './react-wrapper.component';

export const appRoutes: Route[] = [
  {
    path: 'remoteangular',
    loadChildren: () =>
      import('remoteangular/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'remotereact',
    component: ReactWrapperComponent,
  },
  {
    path: '',
    component: NxWelcome,
  },
];

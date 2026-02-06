import 'zone.js/node';
import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

if (import.meta.env.PROD) {
    enableProdMode();
}

export default async function render(url: string, document: string) {
    const html = await renderApplication(
        () => bootstrapApplication(AppComponent, appConfig),
        {
            document,
            url,
        }
    );
    return html;
}

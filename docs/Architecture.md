# Tales and Tea with Tee — Architecture

Repo: **TTT**

## Overview
This project is a static website (HTML + Bootstrap 5) with a lightweight backend powered by Google Sheets + Google Apps Script.

- Frontend: static pages (host anywhere)
- Backend: Google Apps Script Web App
- Data store: Google Sheets

## Data flow
1. User submits Join request (join.html) → Apps Script `POST` → Members sheet
2. User submits Review (book page) → Apps Script `POST` → Reviews sheet
3. Website fetches reviews (reviews page / book page) → Apps Script `GET` → JSON → render

## Configure
Set your Apps Script Web App URL in: `assets/js/config.js`

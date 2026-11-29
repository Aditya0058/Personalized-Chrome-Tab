# Personalized Chrome New Tab
> <One-line A personal new tab react typesctipt based website">

**Live:** https://personalized-chrome-tab.vercel.app/


## Overview
This is single-page app containing following features

- **Pixel canvas greeting** - There is canvas where there are particles forming that Name , they change color when in contact with cursor, The particles also change thier shapes with time in wave like circle, rectangle, plus, diamond.
- **Alive Greeting** - there is a headline which changes with the time of day and rotates its phrasing daily
- **Goal Tracker** - you can track your progress to track to get specific thing which requires target hours
- **Ai Search** - Instead of Google search I applied here AI search, which takes your prompt to platform you have selected
- **WaveFooter** - constantly changing height for each row lines- inspired from whisper flow

---

## Features


### Interactive pixel canvas
- Text is on an offscreen canvas(hidden), then it is sampled into `Pixel[]` via `getImageData` — only pixels with opacity greater than particular threshold are kept.
- Every pixel has (x,y) current cordinates and (homeX, homeY) default cordinates which i'll be using later for animations
- **Shape morphing:** particles cycle through `square → circle → cross → diamond → rect` on per-particle timings which creates a (non-random) wave.
- **Hover interaction:** moving the cursor over the canvas turns nearby pixels into rainbow colors; they smoothly come back to their original color when the cursor leaves.

### Time-aware greeting
- This has six time slots (`lateNight`, `earlyMorning`, `morning`, `afternoon`, `evening`, `night`) changing according to the browser's local hour.
- Multiple greetings per slot; it stays stable across re-reloading but changes day-to-day.
- Re-checks every minute, so the greeting flips automatically.

### Goal tracker
- Goal thumbnail is on left side with rounder corners in black background which blends it with app background color
- It shows percentage of progress by doing (current hours / target hours)
- current hours and target hours can be edited in edit tab which opens when clicked on 'edit' btn at top right corner

### AI search-box
- This is quick way to open desiered Ai platform and put that prompt over there
- There are multiple platforms in dropdown like ChatGpt, Gemini, Deepseek, Grok, etc.
- This uses query parameter URLS for pasting this prompt in chatbox of platform. 
- Whereas some platforms don't have this type of URL like deepseek so when 'Go' pressed it navigates to deepseek and the prompt goes into your clipboard you can paste it manually over there.

### Wave Footer
- This uses mulberry32 function for determining the height of each bar
- Animation makes it transform height smoothly
- It adjusts with change in width of the browser or element.

----
This project uses font named 'Handlee' downloaded from goolge fonts
Image of macbook was taken from official webiste of apple.com



# Screenshot
![alt text](image.png)
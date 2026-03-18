@echo off
cd /d C:\Users\Administrator\.openclaw\workspace\powersolution-website

REM Configure git
"C:\Program Files\Git\cmd\git.exe" config --global user.email "dipak@powersolution.dev"
"C:\Program Files\Git\cmd\git.exe" config --global user.name "Dipak Shaw"

REM Initialize repo
"C:\Program Files\Git\cmd\git.exe" init

REM Add all files
"C:\Program Files\Git\cmd\git.exe" add .

REM Commit
"C:\Program Files\Git\cmd\git.exe" commit -m "Initial commit: Modern homepage with liquid glass UI"

REM Rename branch to main
"C:\Program Files\Git\cmd\git.exe" branch -M main

REM Add remote
"C:\Program Files\Git\cmd\git.exe" remote add origin https://github.com/Dips97/powersolution-website.git

REM Push to GitHub
"C:\Program Files\Git\cmd\git.exe" push -u origin main

echo Done! Check https://github.com/Dips97/powersolution-website
pause
